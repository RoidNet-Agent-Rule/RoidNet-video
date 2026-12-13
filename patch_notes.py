import os

# ---- 1. reference study: the method finding ----
p = 'notes/reference-study-2026-12-13.md'
s = open(p, encoding='utf-8').read()
anchor = "## The frames"
section = """## Why it looks professional: the imagery method

The thing that separates that piece from ours is not the palette or the easing, it is the imagery. It uses **no photographs and no generated pictures at all**. Its imagery is exactly two kinds:

1. **UI drawn in code, as vector.** Panels, windows, rows, chips, bars, the counter, the cursor.
2. **Real screenshots and real recordings of real pages.**

All motion is laid over those two. Nothing is a flat drawn shape pretending to be an object, and nothing is a compressed photograph pretending to be evidence. That is the method, and `imagery-method.md` says how we build the same way in our stack.

"""
assert s.count(anchor) == 1
s = s.replace(anchor, section + anchor)
open(p, 'w', encoding='utf-8').write(s)
print('study updated')

# ---- 2. DECISIONS ----
p = 'DECISIONS.md'
d = open(p, encoding='utf-8').read()
row = ("| 13 Dec 2026 | Imagery is two kinds only: vector UI drawn in the composition, and real captures of real pages. No photographs and no generated pictures. The image tools are the exception for a beat that genuinely needs a picture that is neither, and a generated picture of an interface we could have drawn is not allowed. | `notes/imagery-method.md`, `skills/00-graphic-standard.md` |\n")
marker = "| 13 Dec 2026 | The reference TikTok is the visual target"
assert d.count(marker) == 1
open(p, 'w', encoding='utf-8').write(d.replace(marker, row + marker))
print('decisions updated')

# ---- 3. README tree ----
p = 'README.md'
r = open(p, encoding='utf-8').read()
anchor = "notes/                  the reference study, its measurements and the nine reference frames"
line = "notes/                  the reference study, its measurements, the nine frames, and the imagery method"
assert r.count(anchor) == 1
open(p, 'w', encoding='utf-8').write(r.replace(anchor, line))
print('readme updated')
