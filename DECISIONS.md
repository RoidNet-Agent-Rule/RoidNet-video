# Decisions

One line per decision, newest last, with the date it was settled and where it lives. This file exists so a new agent can read what is settled without reading the history. When a decision changes, add a new line; do not edit the old one.

**The numbered skill set is deleted.** Rows below that name a `skills/...` path are history: that
set went in commit `33d0022` and `SKILL.md` is the only rulebook. Read those paths as "the rule that
was superseded", never as a file to open.

| Date | Decision | Lives in |
|---|---|---|
| 13 Dec 2026, 16:41 | Palette locked: paper `#EFECE6`, ink `#0B1020`, violet `#6C3BFF`, cyan `#19D3FF` as the accent, lemon `#FFD84D` demoted to highlight bar or underline, coral `#FF5C39` for shock beats only. Website blue `#0099FF` is not a video colour: ink reads 10.7:1 on cyan against 6.3:1 on it. | `colours.ts`, `skills/07-accent-library.md` |
| 13 Dec 2026 | Ten accent treatments approved as the reference set. One accent element per frame, never two. | `skills/07-accent-library.md` |
| 13 Dec 2026 | Vary always: at least two treatments per video, differing inside the video and from the video before it, and no move twice in a row. | `skills/00-motion-rules.md`, rule three |
| 13 Dec 2026 | Pace targets: beat entrance 260ms, word stagger 110ms, exit 100ms, a visual change at least every 3s, 70% completion as the aim. | `skills/00-motion-rules.md`, `skills/09-pace-and-devices.md` |
| 13 Dec 2026 | Graphic standard: every graphic is a dimensional panel with real depth and a soft shadow holding real content; the camera never parks; every still carries overlay motion. Collage, sticky notes, scribble and flat rectangles are rejected. Overrides the flat-only lines in `00-motion-rules.md` and the style files where they disagree. | `skills/00-graphic-standard.md` |
| 13 Dec 2026 | Hook rule: a counter jumps 1, 2, 3 over a geometric shape that cracks, then an instant cut with no fade, and the last slide is identical to the first so the piece loops. Every piece loops with the last frame equal to the first. | `skills/13-hook-and-loop.md` |
| 13 Dec 2026 | The graphic standard **supersedes** the flat style guidance in `skills/01` to `06`: soft shadows, depth and dimensional panels are required, "solid fields, hard edges" and the ban on fabricated interfaces are withdrawn. Styles 03 (collage) and 06 (doodle) are retired, not rewritten. | `skills/00-graphic-standard.md`, `skills/01`-`06` |
| 13 Dec 2026 | Grade question settled: the ban was on the five-layer mesh-grade-grain-vignette-glow stack, and that stack stays banned. One restrained grade and one real texture for the whole piece are allowed, never over type. | `skills/00-motion-rules.md` |
| 13 Dec 2026 | Skills 09 merged into one file, `09-pace-and-devices.md`: the measured reference pace plus the platform thresholds. There is one 09, and it is not ambiguous. | `skills/09-pace-and-devices.md` |
| 13 Dec 2026 | GSAP is used for easing only (`gsap.parseEase` into frame-driven interpolations). No GSAP timeline is seeked inside a composition; the timeline bridge in `12-gsap-bridge.md` stays documented but unused. | `skills/00-motion-rules.md`, `skills/12-gsap-bridge.md` |
| 13 Dec 2026 | Real captures are made with Playwright driving the local Chrome against the live site, at 390x844 viewport recorded at 780x1688, three passes: normal, scroll, throttled. | `skills/00-motion-rules.md`, `rec.mjs` |
| 13 Dec 2026 | Audio masters live in the repo under `assets/audio/`. The voice cannot be regenerated from anything else, so it is stored, and `.gitignore` keeps that folder while still ignoring rendered media elsewhere. | `assets/audio/`, `.gitignore` |
| 13 Dec 2026 | Imagery is two kinds only: vector UI drawn in the composition, and real captures of real pages. No photographs and no generated pictures. The image tools are the exception for a beat that genuinely needs a picture that is neither, and a generated picture of an interface we could have drawn is not allowed. | `notes/imagery-method.md`, `skills/00-graphic-standard.md` |
| 13 Dec 2026 | `colours.ts` `SURFACE_RULES` now carries the standard's wording rather than a summary of it, because a build reads that file and not the skill. When the standard changes, `colours.ts` changes in the same commit. | `colours.ts`, `skills/00-graphic-standard.md` |
| 13 Dec 2026 | Lottie approved, through `@remotion/lottie`. He approved it because it closes the "beautiful shapes" requirement fast: animated icons, arrows, small shapes and accents that would take too long to hand-animate. Never the main graphic of a beat. Only animations whose own licence allows commercial use come in, and each is logged in `assets/lottie/README.md`. | `skills/14-lottie.md` |
| 13 Dec 2026 | shadcn/ui and react-three-fiber declined when asked: they are libraries for interactive web UI, their value is behaviour and accessibility, and none of that is visible in a rendered video. (Superseded the same evening for the component-library question; see the entry below when it lands.) | `skills/00-motion-rules.md` |
| 13 Dec 2026 | The component-library question is reopened and the earlier no is superseded. He wants prepared libraries that draw HTML and CSS rather than hand-drawn panels, so the next cuts can be a different level in graphics and motion. | `skills/15-libraries.md` |
| 13 Dec 2026 | Installed for that: Recharts (MIT, charts as plain SVG, animations off and the draw-on driven by the frame) and Mantine (MIT, components as plain HTML and CSS, no Tailwind). Chosen on the three tests: renders inside a React tree, clean commercial licence, good on a phone screen. | `skills/15-libraries.md`, `components/MetricPanel.tsx` |
| 13 Dec 2026 | Tailwind-first galleries (shadcn blocks, Aceternity, Magic UI, Kokonut, Origin, HextaUI, HyperUI, 21st.dev, Motion Primitives, Tremor, DaisyUI, Flowbite, Preline, HeroUI) are not installed. They need Tailwind, and adding Tailwind is a separate deliberate build decision, not a side effect. | `skills/15-libraries.md` |
| 13 Dec 2026 | Rive is the next thing to spike, not to adopt blind: its runtime advances on its own clock, so frame-accurate output needs the low-level canvas API with a manual advance per frame. It has to prove determinism on a still before it goes into a cut. | `skills/15-libraries.md` |
| 13 Dec 2026 | The reference TikTok is the visual target: 51.7s, zero cuts, 44 phrases at 1.17s mean, a word every 0.25s, nothing still past 0.6s, one accent per frame, real screenshots and generated mockups, no photographs, exact loop. | `notes/reference-study-2026-12-13.md` |
| 13 Dec 2026 | This repo is the single source of truth. Code, skills, notes and every decision are pushed here; nothing is left only on a server or in a chat. | this file |
| 13 Dec 2026 | The 17-beat 28.57s cut is the reel of record. `reel.jsx` from the content agent's evening bundle replaces the 18-beat version, and its speed budget (180-200ms entrances, 50ms word stagger, camera resolved by about 0.34 of the beat, hard-cut exits, nothing under 0.8s or over 3s) is now a section of `skills/00-motion-rules.md`. Those numbers override the older 110ms stagger and 260ms entrance. | `reel.jsx`, `skills/00-motion-rules.md` |
| 13 Dec 2026 | Tailwind is in, deliberately: tailwindcss 4.3.5 through `@remotion/tailwind-v4`'s webpack override, preflight never imported, and the only CSS file is `components/tailwind.css`, imported by the components that use utilities. The Tailwind-first galleries are unblocked. | `skills/15-libraries.md`, `components/tailwind.css` |
| 13 Dec 2026 | `MetricPanel`'s chart takes a 44px margin on both sides so the first and last x-axis labels sit inside the card. The draw-on is complete by frame 20, so the last frame is the one that used to clip. | `components/MetricPanel.tsx` |
| 13 Dec 2026, 23:58 | The narration voice is Sadachbia, always, for every RoidNet video, in an energetic reel read: high energy, punchy, driving rhythm, hard stress on the key words, an audible smile, rising into the questions, zero monotone, quick between beats. The script stays his Levantine Arabic, never translated into MSA. The whole script is one take, never line by line. Full text below the table. | `DECISIONS.md`, `SKILL.md` |
| 2026-12-15 | New audience-growth scripts use simple Arabic white with a light Levantine touch; this supersedes the older strong-Levantine narration direction for new episodes only. | `SKILL.md`, `media-os/BRAND/BRAND-VOICE-AR.md` |
| 2026-12-15 | Instinct generates the male AI narration itself; keep one consistent approved voice identity (Sadachbia) and never ask the owner to provide audio or pick a voice per video. | `SKILL.md`, `media-os/BRAND/BRAND-VOICE-AR.md` |
| 2026-12-15 | Visual style is selected per story; the existing RoidNet Kinetic look is a preset, not a universal template. | `SKILL.md`, `media-os/BRAND/VISUAL-IDENTITY.md` |
| 2026-12-15 | Every episode needs explicit approval by its ID before production, and a finished video needs separate approval before publishing. | `AGENTS.md`, `media-os/WORKFLOW/APPROVAL-GATES.md` |

## Detail: the incoming decisions, kept in full

## D1 · The narration voice is Sadachbia

**Settled:** 13 December 2026, after he rejected the Charon narration twice in one night, then picked
the Sadachbia read by number, then said «سجلها بالسكيلز الدائمي».

**1. Voice: Sadachbia.** Not a per-video choice, not a template variable, not something to test again.
A script, a mux note or a render brief that names any other voice is wrong before it starts.

**2. The read.** Energetic reel delivery, verbatim:

> Hype reel narration in Levantine Arabic: high energy, punchy, driving rhythm, hard stress on the key
> words, an audible smile, rising into the questions, zero monotone, quick between beats.

**3. The script stays his Levantine Arabic**, as he writes it. It is not translated into Modern
Standard Arabic. Short colloquial clauses (عم، بي، هلأ، هون، هاد), no word a Levantine speaker would
not say out loud.

**4. One clip for the whole script.** Every line is generated as a single take, never line by line.
Lines are only ever cut out of that take by silence.

**Gate:** no film ships with a different voice, or with a flat read.

**Why, and what was wrong before.** The read he was asking for all along was energetic reel delivery.
Charon was rejected twice tonight as not the RoidNet voice («هذا غير صوتنا يا اخي», «غير صوت رويدنت»),
and a calm MSA read of the same voice was then rejected as not energetic («طريقة الإلقاء مو حماسية»).
The earlier answer kept the voice and changed only the delivery, and it kept the register in MSA,
which is the second half of what was wrong. Reversing it costs a full re-record and a re-mux.

| 13 Dec 2026 | Every Arabic caption line inside a panel is set `dir="rtl"` with `unicodeBidi: 'plaintext'` and written in logical order, so the number falls to the left edge by itself. Without it the Latin and digit runs sit in LTR order and the sentence reads backwards, even when the header line above looks right. Units next to a figure are set at roughly a third to a half of the numeral's cap height, baseline-aligned, same weight family. | `components/MetricPanel.tsx`, `components/RingStat.tsx` |
| 13 Dec 2026 | The ring stat sizes its label by measurement, not by hand: the string is fitted to 74% of the ring's inner diameter (outer radius minus half the stroke), with the model width and `fitText` both bounding the size, and the size computed from the final value so the type never resizes mid-draw. `100.0%` and `9.9%` both sit inside with clearance, and any next number does too. | `components/RingStat.tsx` |
| 13 Dec 2026 | Graphics are built with the libraries installed in the repo, not hand-drawn SVG: Recharts for anything chart-like, Mantine for panels and controls, Lottie for looping motion, Tailwind for layout only and never colour. The palette and surface rules do not bend because a library has defaults; a library that cannot sit in our surface is the wrong library for that beat. | `skills/16-variety-craft-emphasis.md`, `package.json` |
| 13 Dec 2026 | Lottie is proven frame-driven on the render: the same frame three times is byte-identical, an 18-frame beat shows the first 18.75% of a 3.2s animation instead of stretching it, and recolouring happens on a copy of the loaded data so the JSON is never edited. `lottie-react` is deliberately not installed: it is the browser player with its own clock. | `skills/14-lottie.md`, `components/LottieMark.tsx` |
| 13 Dec 2026 | `@remotion/rough-notation` is the emphasis device for a punched word: a hand-drawn underline or circle that draws on with a frame-driven `progress`, in ink or cyan from `colours.ts`. It replaces the flat accent bar where the beat is one word. | `components/LottieMark.tsx`, `skills/07-accent-library.md` |
| 13 Dec 2026 | RemotionUI (remotionui.com, npm `remotion-ui`) and Remocn (remocn.dev) are both MIT and both copy source into the repo through a CLI, with no runtime service: RemotionUI 217 components, last published 7 Dec 2026; Remocn 935 components plus a free read-only hosted MCP server, and no rendering service. Both are allowed by our library rules but neither is installed yet: each needs one component proven on a render first, and Remocn's shadcn init would rewrite our path aliases and Tailwind setup, so it needs a scoped attempt rather than a blind `init`. | `skills/15-libraries.md` |
| 13 Dec 2026 | The punch treatment is `components/Emphasis.tsx`: a hand-drawn underline, circle or box on the one stressed word, ink/violet/cyan only, frame-driven by `progress`. It replaces the straight accent bar as the punch default. Clearance and stroke width scale with the font size, because Arabic descenders are deeper than Latin and a fixed offset clipped them at 96px. | `components/Emphasis.tsx`, `skills/07-accent-library.md` |
| 13 Dec 2026 | The motion gates are measured, not remembered: average shot 1.8-3.0s, the glance rule (new thing every 0.5s, never more than 0.6), motion energy at or above 0.004 per frame, audio at the cut (bed never below -35 dB for more than 120 ms and never in the 250 ms before a cut, transitions spanning the cut, silence only as a 0.18-0.25 s tool, cues peaking on the settle frame), entrance plus mid-shot transformation plus exit on every typed state, the four-item differentiation tuple not repeating within three shots, and a 2-3 frame fast register. The numbers come from a frame-by-frame study of his references on 13 Dec, against our own measured failures (4.09s average with a 12.27s shot, 0.42 change events per second, 0.0002-0.0034 motion energy, 28.6% of audio below -45 dB with a 2.71s silent run and digital silence before every cut, zero exits in eleven shots). The old punch, 22% scale plus a straight bar always on word one, is retired. The sound-onset-ratio gate was withdrawn the same evening: a control test against the middle of the same shots showed the reference does not put a hit on every cut. | `skills/00-motion-rules.md`, `skills/08-motion-vocabulary.md`, `skills/18-sound-design.md`, `skills/17-voice-and-narration.md`, `notes/motion-vocabulary-2026-12-13.md` |

| 13 Dec 2026 | The numbered skill set (01-18) is deleted. `SKILL.md` is the only rulebook, with `references/motion-patterns.md` as its library. The measured gates live inside it as numbers, not as a second document. | Two rulebooks meant two answers to the same question, and the older one won by being longer. |
| 13 Dec 2026, 23:50 | Violet removed from the palette outright, not deprecated. Cyan is the only accent, lemon is the guest on one element, coral stays on shock beats. Every violet hex in the code is now cyan. | `colours.ts`, `theme.ts`, `reel.jsx` |
| 13 Dec 2026, 23:50 | Alexandria Black is the display face for every size. The Almarai display face is gone, and `FontGate` fails a render when the face the composition actually uses does not measure as Alexandria. The old wiring (Alexandria as the hero face only) is what rendered every headline in Almarai with no error. | `theme.ts`, `components/FontGate.tsx` |
| 13 Dec 2026, 23:50 | Measured gates are numbers inside `SKILL.md`: change events per second above 1.6 against a 1.84 reference, headline width ratio at or above 0.99, worst word offset inside 100ms. | `SKILL.md`, Measured gates |
| 14 Dec 2026, 00:24 | Every video carries data motion, not only word motion: numbers that count up or down, charts and graphs that rise and fall, lines and arrows that draw and keep moving. A piece with no animated data element fails. Built with the libraries already in the repo, never hand-rolled. | `SKILL.md`, Data in motion |

| 2026-12-14 | Blender on the runner: measured per-frame cost on a 2-core ubuntu-latest, 720x1280 Cycles CPU | 29.0 s/frame at 24 samples, 17.8 s/frame at 16 samples. 48 frames/24 samples = 23m50s job, just inside the 25-minute timeout; 24 frames/16 samples = 7m38s. Defaults are 24/16. A 25-minute job fits about 80 frames at 16 samples or 49 at 24. |
| 2026-12-14 | Blender test scene camera | `object.camera_add` leaves the camera pointing down -Z, so the first two runs rendered only ground. The camera now tracks an empty at the panel centre, so the keyframed dolly stays framed. |
