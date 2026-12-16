# Icon system

One family of product icons, drawn by anyone. Read when icons look inconsistent, before commissioning or drawing a
set, or for developer hand-off. Adapted from Skill Me (MIT, `THIRD_PARTY_NOTICES.md`). `[practice]`
A logo or app icon is not a UI icon: that is `logo.md`.

**First ask whether to draw at all.** An open set whose stroke and corners match the brand (Lucide, Phosphor, Tabler;
check its licence) is enough for most products: adapt stroke and size, and draw only what is the brand's own. Two sets are
never mixed on one screen.

## Audit first (existing set or finished drawings)
`python <skill>/scripts/icon_audit.py DIR` measures canvas, stroke, caps, joins, colour inheritance, names and weight,
and exits 1 on a failure. It does not see optical balance or metaphor: render them together at the smallest real size and look.

## Decide in this order
Grid limits stroke, stroke limits drawing. Changing the grid later means redrawing everything.
1. **Sizes and style:** the smallest real size (16, 20 or 24 px) sets the detail. Outline or filled; both = two
   coordinated sets with one written rule for which strokes become fills and which counters stay open.
2. **Grid:** 24×24, live area 20×20, 2 px padding. Keylines: square 18×18, circle Ø 20, rectangles 20×16 and 16×20.
   The circle is larger than the square because it looks smaller at the same size.
3. **Stroke:** one weight, from the brand's type: near the text face's stem at that size (2 px at 24 is usual, 1.5
   lighter). Caps, joins and corner radius echo the logo's terminals: rounded mark → round caps; cut mark → butt and miter.
4. **Drawing:** straight edges on the pixel; diagonals and triangles centred by eye; one detail level; plus, chevron
   and arrow drawn once and reused.
5. **Small sizes are redrawn**, not scaled: less detail, open counters, file `name-16.svg`.

## Names and files
- By meaning, not looks: `delete`, not `trash`; `settings`, not `gear`. Lowercase, hyphens, singular, variant at the
  end (`arrow-left-filled`). Keep an alias table (`remove` → `delete`).
- `viewBox="0 0 24 24"`, no `width`/`height`, no editor metadata. Colour inherits: outline `fill="none"
  stroke="currentColor"`, filled `fill="currentColor"`. Putting `fill="currentColor"` on an outline icon fills it in.
- Keep the stroke version as the master; outline strokes only for a platform that requires it.
- Decorative icon: `aria-hidden="true"`. Icon-only button: accessible name on the button and a 24×24 px target at least
  ([WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)). The drawing needs 3:1 against
  its ground when it carries meaning (`accessibility.md`).

## Deliver
`iconos.md`, with no blanks: canvas, live area, keylines · stroke, caps, joins, radius and **which logo feature they
come from** · detail level · names and aliases · export · sizes · who adds icons. Plus the audit output, fixing grid
first, stroke next, names last. Good enough when someone new can draw the next icon without asking.
