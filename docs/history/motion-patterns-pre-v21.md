> **OPTIONAL LIBRARY - NON-BINDING.**
> Restored on the owner's instruction, 15 Dec 2026. Use a pattern from here only when the episode's own
> reference study asks for it. Nothing in this file is a requirement, and V21-POLICY outranks it.

# Motion Patterns Reference

> **Corrected 13 Dec 2026.** This file is his, with four changes: purple is gone (cyan is the only
> accent, yellow is a guest on one element and never on type), the ground is navy with paper
> alternating, the face is Alexandria Black alone, and **light sweep and camera shake are banned**.
> Where this file and `../SKILL.md` disagree, `SKILL.md` wins.

Values assume 30fps and a 1080x1920 canvas. Durations in seconds, with frames in brackets.

## 1. Easing presets

| Name | CSS / GSAP | Use |
|---|---|---|
| snap | cubic-bezier(0.16, 1, 0.3, 1) / expo.out | Default entrance |
| overshoot | cubic-bezier(0.34, 1.56, 0.64, 1) / back.out(1.7) | Pop-ins, stickers, icons |
| elastic | elastic.out(1, 0.5) | Playful bounce on a key word |
| punch | cubic-bezier(0.7, 0, 0.84, 0) / expo.in | Fast exits |
| whip | cubic-bezier(0.85, 0, 0.15, 1) / expo.inOut | Whip pans, wipes |

Remotion: use `spring({ fps, frame, config: { damping: 12, stiffness: 180, mass: 0.6 } })` for overshoot, and `damping: 200` for a clean snap.

## 2. Text entrances (pick a different one each time)

1. Word slam: scale 1.6 to 1, opacity 0 to 1, 0.2s (6f), snap. No screen shake: shake is banned.
2. Mask rise: each word inside an overflow-hidden box, translateY 110% to 0, 0.3s, stagger 60ms.
3. Block wipe: solid accent rectangle sweeps across (0.25s), text revealed behind it, rectangle exits the other way.
4. Flip: rotateX 90deg to 0 with perspective 800px, 0.3s, overshoot.
5. Drop and bounce: translateY -300px to 0 with elastic, 0.45s.
6. Slide from side: translateX 400px to 0 with motion blur (blur 0-12px), 0.25s. RTL: enter from the left, so the eye travels with the reading direction.
7. Scale pop with sticker: word appears inside a rounded rectangle that scales 0 to 1 with overshoot.
8. Glitch in: 3 frames of channel offset (cyan and paper, +/-8px), then settle.
9. Typewriter by word (not by letter, Arabic joining): one word every 4-5 frames with a cursor bar.
10. Counter roll: digits roll vertically, 0.8s, snap end, followed by scale punch 1.15 to 1.

## 3. Scene transitions

1. Whip pan: both scenes translate 1080px with 20px directional blur, 0.2s (6f), whip easing.
2. Punch zoom: outgoing scene scales 1 to 1.8 with blur, cut at peak, incoming scene scales 1.3 to 1.
3. Shape wipe: cyan-to-paper circle or rounded rectangle expands from the key element to fill the screen, next scene already underneath.
4. Slide stack: new scene slides over the old one on its own shadow, old scene shifts 15% and dims.
5. Split reveal: screen cuts in 2-4 horizontal strips that slide out alternating directions, stagger 50ms.
6. Match cut: end on a circle/line/word whose position and size match the first element of the next shot.
7. Glitch cut: 4-6 frames of slice displacement and RGB split, hard cut in the middle.
8. Paper break: one 0.5-1s paper scene with ink text as a rhythm break. Max once per video.
9. Zoom through: camera pushes into a letter counter or shape, emerges in the next scene.
10. Page curl or flip-card: card rotates Y 180deg to reveal the next content. Use sparingly.

## 4. Secondary motion (keeps frames alive during holds)

- Slow push-in: scale 1.00 to 1.06 over the hold, linear.
- Floating shapes: 3-6 brand shapes drifting at different speeds and depths (parallax 0.3x / 0.6x / 1x).
- Underline draw: stroke-dashoffset animation on the highlighted word, 0.3s.
- Icon loop: 2-frame wiggle or rotate +/-3deg every 0.5s.
- Highlight bar: a flat cyan bar behind the highlighted word grows from right to left (RTL), 0.25s. Flat fill, no gradient.
- Number ticking, progress bars filling, cursor clicking, chat bubbles popping.
- Light sweep: **banned.** A sheen across a card reads as a template. Use the underline draw or a number tick instead.

## 5. Animated elements kit (all in brand colors)

- Rounded stickers (radius 32-48px) with navy 3px outline and offset shadow 8px 8px 0 navy for a bold graphic look.
- Pill labels for tags like "جديد", "مجاني": cyan field or paper on navy, no gradient.
- Device frames (phone, browser) with soft shadow for app and website demos.
- Arrows and hand-drawn circles in cyan. Purple is banned.
- Cursor and tap ripple (cyan ring expanding and fading, 0.4s).
- Progress and stat cards with big numerals.

## 6. Beat grid cheat sheet (30fps)

| BPM | Frames per beat | Frames per bar (4 beats) |
|---|---|---|
| 100 | 18 | 72 |
| 110 | 16.4 | 65.5 |
| 120 | 15 | 60 |
| 125 | 14.4 | 57.6 |
| 128 | 14.1 | 56.3 |

Prefer 120 BPM for clean integer frames. Place scene cuts on beats 1 and 3 of each bar, secondary pops on beats 2 and 4, and small ticks on off-beats.

## 7. Arabic typography details

- Weight: 800-900 for headlines, 700 for supporting text. Never below 600 in video.
- Highlight style: color only, background block, or underline. Do not mix more than one.
- Kashida (tatweel) stretching is allowed for emphasis on a single short headline word. Do not use on body text.
- Numbers: use Western digits (0-9) for stats unless the brief asks for Eastern Arabic digits (٠-٩). Stay consistent in one video.
- Punctuation: Arabic comma (،) and question mark (؟).
- Line breaks: break by meaning, never leave a single short word alone on the last line (prepositions like في, من, على must stay with the next word).
- Reading time: allow 0.25s per word minimum on screen. A 4-word headline needs at least 1.2s of visibility including the entrance.
- Contrast: ink on paper passes easily. Cyan is never used for type under 120px; use ink instead.

## 8. Example hook set (for "web design company" promo)

- "موقعك يخسر عملاءك" with the word "يخسر" struck through and replaced by "يجذب".
- "٣ ثوانٍ فقط" counter ticking to 3, then the sentence "هذا كل ما تملكه لإقناع الزائر".
- "موقع احترافي؟ خلال ٧ أيام" with 7 punching to full screen.

## 9. Remotion skeleton (starting point)

```tsx
import {AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';

const BG = '#0B1020', INK = '#0B1020', PAPER = '#EFECE6', CYAN = '#19D3FF';

const Word: React.FC<{text: string; delay?: number; accent?: boolean}> = ({text, delay = 0, accent}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - delay, fps, config: {damping: 12, stiffness: 180, mass: 0.6}});
  const y = interpolate(s, [0, 1], [110, 0]);
  return (
    <span style={{display: 'inline-block', overflow: 'hidden', margin: '0 14px'}}>
      <span style={{
        display: 'inline-block',
        transform: `translateY(${y}%) scale(${0.9 + 0.1 * s})`,
        opacity: s,
        color: accent ? CYAN : PAPER,
      }}>{text}</span>
    </span>
  );
};

export const Hook: React.FC = () => (
  <AbsoluteFill style={{background: BG, direction: 'rtl', justifyContent: 'center', alignItems: 'center',
    fontFamily: 'Alexandria', fontWeight: 900, fontSize: 190, textAlign: 'center', padding: '0 80px'}}>
    <div><Word text="موقعك" /><Word text="يخسر" delay={4} accent /><Word text="عملاءك" delay={8} /></div>
  </AbsoluteFill>
);
```

Load the Alexandria TTF from `fonts/` yourself, wait for `document.fonts.ready`, and gate the render on a width check. No `@remotion/google-fonts`, no fallback chain.
