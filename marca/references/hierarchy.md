# Visual hierarchy

Reading order of one view: hero, card, poster, slide, app screen. Read when a layout "feels flat" or "everything competes",
and before showing a board, kit page or site preview. Adapted from Skill Me (MIT, `THIRD_PARTY_NOTICES.md`). `[practice]`
A whole app's redesign belongs to `disenar-apps`; the type scale is in `type.md`.

1. **One focal point per view.** Ask "if they see one thing, which?" If the user cannot say, that is the problem to fix
   first. Two equally important things = two views.
2. **Three levels:** primary (one element or tight group) · secondary · tertiary (labels, metadata). Needing a
   fourth means cutting content.
3. **Subtract before adding.** "Make it pop" on one element after another ends with everything shouting.
4. **Levers, strongest first;** the next one only when the previous is used up:

   | Lever | Use |
   |---|---|
   | Size | primary ≥ 2× body, about 3× if it is seen at a glance (ad, banner) |
   | Weight | differences inside a block; does not rescue a headline that is too small |
   | Contrast and colour | reinforces; the order must survive greyscale |
   | Position | start of the reading direction; move the element, don't fight its place with colour |
   | Space | isolating an element raises it without enlarging it |

5. **Squint test, for real:** blur the capture and look at it (one command, in colour and then in grey):
   `ffmpeg -i view.png -vf "gblur=sigma=12,format=gray" squint.png` (raise sigma until text is unreadable).
   What remains is the actual hierarchy. If the wrong element wins, change size or contrast, never add noise elsewhere.
6. **Path:** write the intended order 1 → 2 → 3 and the one the blurred image shows; each mismatch names its lever.

**Deliver:** focal point · level of each element · changes with values ("headline 32 → 48 px; photo 60 % → 35 %") ·
blurred before and after. Secondary text stays readable: lower in rank is not lower than 4.5:1.

The logo is rarely the focal point: on a product page it signs, it does not shout.
