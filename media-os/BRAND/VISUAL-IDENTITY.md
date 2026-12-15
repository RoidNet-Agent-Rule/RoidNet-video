V2.1 precedence: follow media-os/CREATIVE/V21-POLICY.md over any conflicting historical creative or voice rule below.

> V2 precedence: creative direction follows media-os/SKILLS/creative-director/SKILL.md and media-os/CREATIVE/PRODUCTION-STANDARD.md (paths relative to repository root). Fixed visual styles and mandatory universal loops are superseded. Preserve factual, privacy and approval rules.

# Visual Identity & Art Direction

## Principle
The story chooses the visual style. RoidNet should be recognizable as the publisher, but every episode does not need to look like the previous one.

Keep a coherent art direction inside each video. Do not randomly mix styles from shot to shot unless the story deliberately calls for contrast.

## Visual vocabulary
Choose one primary approach and optionally one supporting approach:
- Editorial 2D character animation.
- Cinematic 2.5D illustration and parallax.
- Motion-comic / graphic-novel storytelling.
- Kinetic typography and bold motion graphics.
- 3D scenes and object animation.
- Animated data visualizations and diagrams.
- Real screen recordings or browser captures for genuine demonstrations.
- AI-generated illustrations, environments, props, and scene assets.
- Hybrid treatments combining compatible approaches.

## Selection rules
Before production, explain:
1. Why the style suits the story.
2. What the viewer sees in the first two seconds.
3. Which visual elements repeat to create continuity.
4. What must be generated, captured, drawn, or animated.
5. Which tools are actually available and what each one will do.

Do not default to kinetic typography for every topic. Use it when numbers, contrasts, or headlines are the story. Use characters and scenes for emotional stories or human behavior. Use screen capture when authenticity matters.

## Tools
Inspect the current repository and `references/motion-tools.md` before recommending dependencies. Prefer tools already installed and proven:
- Remotion + React for deterministic frame-based composition/rendering.
- GSAP easing, Recharts, D3, Mantine, Three.js / React Three Fiber, PixiJS, Lottie, and packages recorded in `references/motion-tools.md`.
- Image generation available inside the active agent or connected image tool for custom story assets.
- Video generation only when an accessible tool is confirmed and cost, licence, and output limits are understood.
- FFmpeg for assembly and encoding.

Never claim a tool is available, connected, or free until verified. Never install a dependency or subscribe to a paid service without owner approval.

## Brand anchors
- RoidNet logo may appear subtly in the close or as a publisher mark when appropriate.
- Use the RoidNet palette as an option, not a forced palette for every story.
- Keep Arabic readable and correctly shaped.
- Maintain consistent editorial quality, sound design, and storytelling even when the visual style changes.

## Asset integrity
- Prefer original assets. Generated images are allowed when they support the story; do not generate decorative filler.
- Do not clone another creator's exact design, storyboard, or animation.
- Do not use copyrighted characters, music, footage, fonts, or sound effects without a suitable licence.
- Do not fabricate interfaces, statistics, quotes, screenshots, or customer evidence. Label dramatizations and hypothetical examples.
- Keep an asset/source log for each episode.
