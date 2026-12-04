/**
 * Plain headline text. Legacy `*emphasis*` markers are stripped: the Ivory and Forest system
 * has no italic accent phrases (HANDOVER.md section 6). Brick is applied in layouts, once per slide.
 */
export function Rich({ text }: { text: string }) {
  return <>{text.replaceAll('*', '')}</>
}
