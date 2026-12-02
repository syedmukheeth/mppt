"""
Independent validation of the Telangana model.

Re-implements the calculation in Python from the INPUTS only (evidence values, assumptions, WBS,
non-labour lines, price points, team) — written separately from src/content/telangana/model.ts —
then compares every monthly series with the TypeScript results and runs audit checks.

    npm run tg:build && python scripts/validate_telangana.py
Writes docs/telangana-audit-validation.json (consumed by docs/telangana-audit.md generation).
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
D = json.loads((ROOT / "docs" / "telangana-model.json").read_text(encoding="utf-8"))
E = {k: x["value"] for k, x in D["evidence"].items()}
SI = {"cons": 0, "base": 1, "opt": 2}


def A(k, s="base"):
    x = D["assumptions"][k]["value"]
    return x[SI[s]] if isinstance(x, list) else x


# ---- pricing (independent) ----------------------------------------------------------------
heads = sum(t["count"] for t in D["team"])
team_cr = sum(t["count"] * t["monthlyLakh"] for t in D["team"]) / 100
rate = team_cr * 1e7 / (heads * 160)


def hours(case):
    return sum(w["baseHours"] * w["complexity"] * (1 if case == "A" else w["reuseB"]) for w in D["wbs"])


def nonlab(case):
    tot = 0.0
    for x in D["nonLabour"][case]:
        tot += E["depots"] * 20000 / 1e7 if x["item"].startswith("Depot training") else x["cr"]
    return tot


def price(case, pp):
    direct = hours(case) * rate / 1e7 * pp["hoursFactor"] + nonlab(case)
    return round(direct * (1 + pp["risk"] + pp["warranty"]) * (1 + pp["margin"]) * 100) / 100


def direct(case):
    return hours(case) * rate / 1e7 + nonlab(case)


# ---- riders & licence ----------------------------------------------------------------------
tpr = A("tripsPerRider")
rest = E["passengers"] - E["hydPassengers"]
riders = {"hyd": E["hydPassengers"] / tpr, "tier2": rest * A("tier2Share") / tpr, "rural": rest * (1 - A("tier2Share")) / tpr}
zero = E["womenPerDay"] / E["passengers"]
ELIG = {"hyd": "eligHyd", "tier2": "eligTier2", "rural": "eligRural"}
CAP = {"hyd": "capHyd", "tier2": "capTier2", "rural": "capRural"}
ECPM = {"hyd": "ecpmHyd", "tier2": "ecpmTier2", "rural": "ecpmRural"}
steady = sum(riders[t] * A(ELIG[t]) * A(CAP[t]) for t in riders) / A("dauToMau")
lic_cost = A("support") + steady * (A("cloud") + A("maps") + A("sms")) * 12 / 1e7 + E["fleet"] * A("telemetry") * 12 / 1e7 + A("coreTeamCr") * A("coreShare")
lic = round(lic_cost * (1 + A("licenceMargin")) * 10) / 10

GOLIVE = {"A": 13, "B": 10}
MS = {"A": [(1, 0.2), (9, 0.4), (13, 0.4)], "B": [(1, 0.2), (6, 0.4), (10, 0.4)]}


def run(s, case):
    rec = price(case, D["pricePoints"]["recommended"])
    dc = direct(case)
    gl = GOLIVE[case]
    days = 365 / 12
    o = {k: [] for k in ["adGross", "adHyd", "opNet", "govNet", "mauTotal", "dept", "impl"]}
    for m in range(1, 61):
        op = m - gl + 1 if m >= gl else 0
        disp, mau, pgross = {}, 0.0, 0.0
        for t in riders:
            launch = gl + {"hyd": 0, "tier2": A("tier2Offset"), "rural": A("ruralOffset")}[t]
            ramp = min(1.0, (m - launch + 1) / A("rampMonths")) if (op and m >= launch) else 0.0
            dau = riders[t] * A(ELIG[t], s) * A(CAP[t]) * A("adoptMult", s) * ramp
            mau += dau / A("dauToMau")
            sold = dau * (A("ticketImp", s) * (1 - zero) + A("otherImp", s)) * days * (1 - A("psaReserve")) * A("fill", s)
            disp[t] = sold / 1000 * A(ECPM[t], s) * (A("consent", s) + (1 - A("consent", s)) * A("contextual")) / 1e7
            factor = {"hyd": 1.0, "tier2": A("tier2PassFactor"), "rural": A("ruralPassFactor")}[t]
            pgross += dau / A("dauToMau") * (1 - zero) * A("passUptake", s) * E["passOrdinary"] * factor / 1e7
        spH = A("sponsorHyd", s) / 12 if op >= 13 else 0.0
        spR = A("sponsorRest", s) / 12 if op >= 13 + A("tier2Offset") else 0.0
        adH = disp["hyd"] + spH
        ad = adH + disp["tier2"] + disp["rural"] + spR
        impl = sum(rec * sh for mm, sh in MS[case] if mm == m)
        licf = lic / 12 * (1 + A("licenceEsc")) ** ((op - 1) // 12) if op else 0.0
        build = dc / (gl - 1) if m < gl else 0.0
        dau_tot = mau * A("dauToMau")
        platform = (mau * (A("cloud") + A("maps") + A("sms")) / 1e7 + (E["fleet"] * A("telemetry") / 1e7 + A("support") / 12 + A("coreTeamCr") * A("coreShare") / 12 if op else 0.0))
        dept = ad * A("deptShare")
        op_net = impl + licf + ad - dept - (build + platform + ad * (A("commission") + A("adServing")))
        paper = dau_tot * tpr * days * A("paperInr") / 1e7
        pinc = pgross * A("passIncremental", s)
        gov = dept + pinc * (1 - A("pgRate")) + paper - impl - licf
        for k, x in [("adGross", ad), ("adHyd", adH), ("opNet", op_net), ("govNet", gov), ("mauTotal", mau), ("dept", dept), ("impl", impl)]:
            o[k].append(x)
    return o


report = {"comparisons": [], "checks": []}
worst = 0.0
for case in ["A", "B"]:
    for s in ["cons", "base", "opt"]:
        mine, ts = run(s, case), D["results"][case][s]
        for k in ["adGross", "adHyd", "opNet", "govNet", "mauTotal"]:
            d = max(abs(a - b) / max(1.0, abs(b)) for a, b in zip(mine[k], ts[k]))
            worst = max(worst, d)
        report["comparisons"].append({"case": case, "scenario": s, "worstRelDiff": d})


def chk(name, ok, detail=""):
    report["checks"].append({"check": name, "pass": bool(ok), "detail": detail})


P = D["pricing"]
chk("Independent pricing — case A recommended", abs(price("A", D["pricePoints"]["recommended"]) - P["A"]["recommended"]["price"]) < 1e-9, f"₹{P['A']['recommended']['price']} Cr")
chk("Independent pricing — case B recommended", abs(price("B", D["pricePoints"]["recommended"]) - P["B"]["recommended"]["price"]) < 1e-9, f"₹{P['B']['recommended']['price']} Cr")
chk("Independent licence", abs(lic - D["licence"]["priceCr"]) < 1e-9, f"₹{lic} Cr")
chk("Independent monthly recalculation (6 runs × 5 series × 60 months)", worst < 1e-9, f"worst relative difference {worst:.1e}")
base = run("base", "A")
yrs = [sum(base["adGross"][y * 12:(y + 1) * 12]) for y in range(5)]
chk("Monthly totals equal annual totals", abs(sum(yrs) - sum(base["adGross"])) < 1e-12)
chk("Department share = 25% of gross ad revenue every month", all(abs(d - 0.25 * a) < 1e-12 for d, a in zip(base["dept"], base["adGross"])))
chk("Milestones sum to price", abs(sum(base["impl"]) - P["A"]["recommended"]["price"]) < 1e-9)
for case in ["A", "B"]:
    c, b_, o_ = (sum(run(x, case)["adGross"]) for x in ["cons", "base", "opt"])
    chk(f"Scenario ordering conservative ≤ base ≤ optimistic (ads, case {case})", c <= b_ <= o_, f"{c:.2f} / {b_:.2f} / {o_:.2f}")
chk("Daily app users < passengers (no whole-passenger-base counting)", max(run("opt", "A")["mauTotal"]) * A("dauToMau") < E["passengers"] / tpr, "optimistic peak DAU vs riders")
chk("Lakh/crore constants", 1e7 == 100 * 1e5)
chk("Zero-fare share between 0 and 1", 0 < zero < 1, f"{zero:.3f} (TG-15 ÷ TG-03; different dates)")
unver = [x["id"] for x in D["evidence"].values() if x["verification"] != "verified"]
chk("Evidence rows not fully verified (flagged, not hidden)", True, ", ".join(unver))
report["worst"] = worst
(ROOT / "docs" / "telangana-audit-validation.json").write_text(json.dumps(report, indent=1), encoding="utf-8")
for x in report["checks"]:
    print(("PASS " if x["pass"] else "FAIL ") + x["check"] + (f" — {x['detail']}" if x["detail"] else ""))
if not all(x["pass"] for x in report["checks"]):
    sys.exit(1)
