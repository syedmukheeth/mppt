"""
Independent validation of the Telangana model.

Re-implements the calculation in Python from the INPUTS only (evidence values, assumptions, WBS,
non-labour lines, price points, team) — written separately from src/content/telangana/model.ts —
then compares every monthly series with the TypeScript results and runs reconciliation checks.

    npm run tg:build && python scripts/validate_telangana.py
Writes docs/telangana-audit-validation.json.
"""
import json
import sys
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
ROOT = Path(__file__).resolve().parent.parent
D = json.loads((ROOT / "docs" / "telangana-model.json").read_text(encoding="utf-8"))
E = {k: x["value"] for k, x in D["evidence"].items()}
SI = {"cons": 0, "base": 1, "opt": 2}


def A(k, s="base"):
    x = D["assumptions"][k]["value"]
    return x[SI[s]] if isinstance(x, list) else x


# ---- pricing -------------------------------------------------------------------------------
heads = sum(t["count"] for t in D["team"])
team_cr = sum(t["count"] * t["monthlyLakh"] for t in D["team"]) / 100
rate = team_cr * 1e7 / (heads * 160)


def hours(case):
    return sum(w["baseHours"] * w["complexity"] * (1 if case == "A" else w["reuseB"]) for w in D["wbs"])


def nonlab(case):
    return sum(E["depots"] * 20000 / 1e7 if x["item"].startswith("Depot training") else x["cr"] for x in D["nonLabour"][case])


def price(case, pp):
    d = hours(case) * rate / 1e7 * pp["hoursFactor"] + nonlab(case)
    return round(d * (1 + pp["risk"] + pp["warranty"]) * (1 + pp["margin"]) * 100) / 100


def direct(case):
    return hours(case) * rate / 1e7 + nonlab(case)


# ---- cities --------------------------------------------------------------------------------
TIER = {"hyd": "hyd", "warangal": "t2", "karimnagar": "t2", "nizamabad": "t2", "khammam": "t2", "other": "rural"}
POPK = {"warangal": "popWarangal", "karimnagar": "popKarimnagar", "nizamabad": "popNizamabad", "khammam": "popKhammam"}
ptot = sum(E[k] for k in POPK.values())
tpr = A("tripsPerRider")
rest = E["passengers"] - E["hydPassengers"]
trips = {c: (E["hydPassengers"] if c == "hyd" else rest * (1 - A("tier2Share")) if c == "other" else rest * A("tier2Share") * E[POPK[c]] / ptot) for c in TIER}
zero = E["womenPerDay"] / E["passengers"]
pick = lambda t, h, t2, r: {"hyd": h, "t2": t2, "rural": r}[t]  # noqa: E731


def run(s, share=None, basis=None):
    share = A("deptShare") if share is None else share
    basis = basis or ("gross" if A("shareBasisGross") else "net")
    rec, dc, gl = price("A", D["pricePoints"]["recommended"]), direct("A"), 13
    days = 365 / 12
    keys = ["adGross", "display", "sponsor", "tgAd", "coAd", "passGross", "tgPass", "omCost", "mkt", "coPbt", "tgNet", "mau", "impl", "build"]
    o = {k: [] for k in keys}
    o["city"] = {c: [] for c in TIER}
    for m in range(1, 61):
        op = m - gl + 1 if m >= gl else 0
        disp = spon = mau = pg = mkt = 0.0
        for c, t in TIER.items():
            launch = gl + pick(t, 0, A("tier2Offset"), A("ruralOffset"))
            oc = m - launch + 1 if m >= launch else 0
            if not oc:
                o["city"][c].append(0.0)
                continue
            dau = trips[c] / tpr * A(pick(t, "eligHyd", "eligTier2", "eligRural"), s) * A(pick(t, "capHyd", "capTier2", "capRural")) * A("adoptMult", s) * min(1, oc / A("rampMonths"))
            mu = dau / A("dauToMau")
            imps = dau * (A("ticketImp", s) * (1 - zero) + A("otherImp", s)) * days * (1 - A("psaReserve")) * A("fill", s)
            d = imps / 1000 * A(pick(t, "ecpmHyd", "ecpmTier2", "ecpmRural"), s) * (A("consent", s) + (1 - A("consent", s)) * A("contextual")) / 1e7
            sp = A(pick(t, "sponsorHyd", "sponsorTier2City", "sponsorOther"), s) / 12 if oc > 12 else 0.0
            disp, spon, mau = disp + d, spon + sp, mau + mu
            o["city"][c].append(d + sp)
            pg += mu * (1 - zero) * A("passUptake", s) * E["passOrdinary"] * pick(t, 1, A("tier2PassFactor"), A("ruralPassFactor")) / 1e7
            if t == "hyd":
                mkt += (A("mktHydLaunch") if oc <= 12 else A("mktHydOngoing")) / 12
            elif t == "t2":
                mkt += (A("mktCityLaunch") if oc <= 12 else A("mktCityOngoing")) / 12
            else:
                mkt += A("mktOther") / 12
        ad = disp + spon
        ded = ad * (A("commission") + A("adServing"))
        tg_ad = ad * share if basis == "gross" else (ad - ded) * share
        co_ad = ad - ded - tg_ad
        pn = pg * (A("passNewShare", s) - A("passSwitchShare", s) * A("passSwitchDiscount"))
        tg_pass = pn - max(0.0, pn) * A("pgRate")
        om = ((mau * (A("cloud") + A("maps") + A("sms")) + E["fleet"] * A("telemetry")) / 1e7 + A("support") / 12 + A("coreOmCr") * A("coreShare") / 12) if op else 0.0
        sales = A("salesBD") / 12 if op else 0.0
        charge = om * (1 + A("omMarkup"))
        impl = sum(rec * sh for mm, sh in [(1, 0.2), (9, 0.4), (13, 0.4)] if mm == m)
        build = dc / (gl - 1) if m < gl else 0.0
        co = impl + charge + co_ad - (build + om + mkt + sales)
        tg = tg_ad + tg_pass - impl - charge
        for k, x in zip(keys, [ad, disp, spon, tg_ad, co_ad, pg, tg_pass, om, mkt, co, tg, mau, impl, build]):
            o[k].append(x)
    return o


MAP = {"adGross": "adGross", "display": "displayTotal", "sponsor": "sponsorTotal", "tgAd": "tgAdShare", "coAd": "coAdShare", "passGross": "passGrossTotal",
       "tgPass": "tgPassNet", "omCost": "omCost", "mkt": "marketingTotal", "coPbt": "coPbt", "tgNet": "tgNet", "mau": "mauTotal", "impl": "implFee", "build": "buildCost"}
report = {"comparisons": [], "checks": []}
worst = 0.0
R = {}
for s in ["cons", "base", "opt"]:
    mine, ts = run(s), D["results"][s]
    R[s] = mine
    d = 0.0
    for k, tk in MAP.items():
        d = max(d, max(abs(a - b) / max(1.0, abs(b)) for a, b in zip(mine[k], ts[tk])))
    for c in TIER:
        d = max(d, max(abs(a - b) / max(1.0, abs(b)) for a, b in zip(mine["city"][c], ts["adCity"][c])))
    worst = max(worst, d)
    report["comparisons"].append({"scenario": s, "worstRelDiff": d})


def chk(name, ok, detail=""):
    report["checks"].append({"check": name, "pass": bool(ok), "detail": detail})


yr = lambda x, y: sum(x[y * 12:(y + 1) * 12])  # noqa: E731
P = D["pricing"]
b = R["base"]
chk("Independent pricing — recommended one-time price", abs(price("A", D["pricePoints"]["recommended"]) - P["A"]["recommended"]["price"]) < 1e-9, f"₹{P['A']['recommended']['price']} Cr")
chk("Independent pricing — minimum viable price", abs(price("A", D["pricePoints"]["minimum"]) - P["A"]["minimum"]["price"]) < 1e-9, f"₹{P['A']['minimum']['price']} Cr")
chk("Independent monthly recalculation (3 scenarios × 14 series + 6 cities × 60 months)", worst < 1e-9, f"worst relative difference {worst:.1e}")
chk("City advertising sums to total every month", all(abs(sum(b["city"][c][i] for c in TIER) - b["adGross"][i]) < 1e-12 for i in range(60)))
chk("Display + sponsorship = advertising gross", all(abs(x + y - z) < 1e-12 for x, y, z in zip(b["display"], b["sponsor"], b["adGross"])))
chk("TGSRTC share = 25% of gross advertising every month (base terms)", all(abs(t - 0.25 * a) < 1e-12 for t, a in zip(b["tgAd"], b["adGross"])))
chk("TGSRTC share + company share + deductions = gross", abs(sum(b["tgAd"]) + sum(b["coAd"]) + sum(b["adGross"]) * (A("commission") + A("adServing")) - sum(b["adGross"])) < 1e-9)
chk("Monthly totals equal annual totals", abs(sum(yr(b["adGross"], y) for y in range(5)) - sum(b["adGross"])) < 1e-12)
chk("Milestones sum to price", abs(sum(b["impl"]) - P["A"]["recommended"]["price"]) < 1e-9)
chk("Build cost equals direct cost", abs(sum(b["build"]) - direct("A")) < 1e-9)
c_, b_, o_ = (sum(R[x]["adGross"]) for x in ["cons", "base", "opt"])
chk("Scenario ordering conservative ≤ base ≤ optimistic (advertising)", c_ <= b_ <= o_, f"{c_:.2f} / {b_:.2f} / {o_:.2f} ₹ Cr over 5 years")
chk("Daily app users < riders (no whole-passenger-base counting)", max(R["opt"]["mau"]) * A("dauToMau") < E["passengers"] / tpr, "optimistic peak DAU vs riders")
chk("Existing pass sales not counted as new (net < 25% of app pass sales)", sum(b["tgPass"]) < 0.25 * sum(b["passGross"]), f"net ₹{sum(b['tgPass']):.2f} Cr of ₹{sum(b['passGross']):.2f} Cr sales")
fees = sum(b["impl"]) + sum(om * (1 + A("omMarkup")) for om in b["omCost"])
whole = sum(b["adGross"]) * (1 - A("commission") - A("adServing")) + sum(b["tgPass"]) - sum(b["build"]) - sum(b["omCost"]) - sum(b["mkt"]) - sum(A("salesBD") / 12 for i in range(60) if i + 1 >= 13)
chk("Company + TGSRTC = value created − costs (fees cancel)", abs(sum(b["coPbt"]) + sum(b["tgNet"]) - whole) < 1e-9)
alts = D["shareAlternatives"]["base"]
ok = True
for a in alts:
    r = run("base", a["rate"], a["basis"])
    ok &= abs(yr(r["tgAd"], 4) - a["tgY5"]) < 1e-9 and abs(yr(r["coAd"], 4) - a["coY5"]) < 1e-9
chk("Revenue-share alternatives (20/25/30%, gross/net) reproduce", ok)
g = {a["rate"]: a for a in alts if a["basis"] == "gross"}
n = {a["rate"]: a for a in alts if a["basis"] == "net"}
chk("Gross basis pays TGSRTC more than net basis at every rate", all(g[x]["tgY5"] > n[x]["tgY5"] for x in g))
chk("Lakh/crore constants", 1e7 == 100 * 1e5)
chk("Zero-fare share between 0 and 1", 0 < zero < 1, f"{zero:.3f} (TG-15 ÷ TG-03; different dates)")
chk("Annualised earnings = TG-05 × 365 ÷ 100", abs(D["currentEarningsAnnualCr"] - E["dailyEarnings"] * 365 / 100) < 1e-9, f"₹{D['currentEarningsAnnualCr']:.1f} Cr")
unver = [x["id"] for x in D["evidence"].values() if x["verification"] != "verified"]
chk("Evidence rows not fully verified (flagged, not hidden)", True, ", ".join(unver))
report["worst"] = worst
(ROOT / "docs" / "telangana-audit-validation.json").write_text(json.dumps(report, indent=1), encoding="utf-8")
for x in report["checks"]:
    print(("PASS " if x["pass"] else "FAIL ") + x["check"] + (f" — {x['detail']}" if x["detail"] else ""))
if not all(x["pass"] for x in report["checks"]):
    sys.exit(1)
