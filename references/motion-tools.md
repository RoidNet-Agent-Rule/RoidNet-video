# Motion tools

The twenty tools in the MUTQIN motion studio guide, one row each: what it is, where it fits our
pipeline, whether it is installed on the render server, and the exact import or command.

Installed means it resolves in `node_modules` on the render server and the version below was read
from the package itself, not from the guide. Rendering stays free: nothing here needs a paid key or a
login, and anything that does is documented as not installed.

| # | Tool | What it is | Where it fits | Installed | Use it with |
|---|---|---|---|---|---|
| 1 | HyperFrames | Open-source HTML-to-MP4 renderer aimed at code and AI agents | An alternative render path for HTML motion. We render in Remotion, so this is a fallback, not the default | no | `npm i hyperframes@0.10.43`, then its CLI |
| 2 | GSAP Skills | GSAP's own guidance for agents, not a package | The easing curves every composition already uses | gsap 3.15.1 | `import gsap from 'gsap'; gsap.parseEase('expo.out')` |
| 3 | Blender MCP | MCP server that drives Blender through an AI assistant | Real 3D objects, headless only in theory: it needs a running Blender with its socket add-on | no | `npm i blender-mcp@1.0.1` plus Blender installed and running |
| 4 | Video Shotcraft | Agent skill (Apache-2.0) with 124 shot recipe cards and 150 motion shots, built on Remotion | A recipe library to read for shot ideas. Nothing to install | no | clone `github.com/vincentwei1021/video-shotcraft`, read the recipe cards |
| 5 | Motion Canvas | TypeScript scene and generator model for explainers | Diagram and explainer beats. We stay in Remotion, so this is reference | @motion-canvas/core 3.17.2 | `import {makeScene2D} from '@motion-canvas/core'` |
| 6 | Anime.js | Timeline animation for DOM and SVG | Fast SVG timelines inside a frame | animejs 5.0.1 | `import {animate} from 'animejs'` |
| 7 | Motion | Framer Motion's successor, React animation with springs and gestures | UI-style springs on panels. Time-based, so drive it from the frame, never its own clock | motion 15.0.2 | `import {motion} from 'motion/react'` |
| 8 | React Spring | Spring physics for React | Panel and chip motion that should settle, not stop | @react-spring/web 10.1.2 | `import {useSpring, animated} from '@react-spring/web'` |
| 9 | Manim | Python mathematical animation | Charts and maths beats with real equations | no | needs `pip3` and cairo/pango: `pip install manim` |
| 10 | D3 | Data scales, axes, shapes, path generators | Every chart beat: scales, ticks, path data | d3 7.9.2 | `import * as d3 from 'd3'` |
| 11 | Rough.js | Hand-drawn primitives | Sketchy shapes. For emphasis on type we already use @remotion/rough-notation | roughjs 4.6.6 | `import rough from 'roughjs'` |
| 12 | Paper.js | Vector graphics and geometry | Complex vector paths, boolean geometry | paper 0.17.0 | `import paper from 'paper'` |
| 13 | Three.js | WebGL 3D | Real 3D objects and scenes | three 0.187.0 | `import * as THREE from 'three'` |
| 14 | React Three Fiber | React renderer for Three.js | 3D as components inside a Remotion frame | @react-three/fiber 9.8.2 | `import {Canvas} from '@react-three/fiber'` |
| 15 | Drei | Helpers and abstractions for React Three Fiber | Cameras, controls, loaders, environments | @react-three/drei 10.7.9 | `import {OrbitControls} from '@react-three/drei'` |
| 16 | PixiJS | 2D WebGL renderer | Dense 2D particle and sprite work | pixi.js 8.23.0 | `import {Application} from 'pixi.js'` |
| 17 | WhisperX | Word-level timestamps from audio | Timing our own voice takes to the frame: the word onsets the cut needs | no | needs `pip3` and torch: `pip install whisperx` |
| 18 | MoviePy | Python video editing | Trimming and concatenation in Python. ffmpeg covers what we do | no | needs `pip3`: `pip install moviepy` |
| 19 | FFmpeg | The system video and audio tool | Muxing the voice, the bed and the loudnorm pass | ffmpeg 6.1.1-3ubuntu5 | `ffmpeg -i in.mp4 ...` |
| 20 | Lottie Web | Browser Lottie player | **Not used on purpose.** It runs on its own clock. Frame-driven Lottie is `@remotion/lottie` 4.0.549, which is installed | lottie-web 5.13.0 | `import lottie from 'lottie-web'` only if a browser preview is needed |

## What is not installed, and why

- **HyperFrames, Blender MCP, Video Shotcraft, Manim, WhisperX, MoviePy** are documented only. HyperFrames and Video Shotcraft because we render in Remotion and a second render path would fork the pipeline; Blender MCP because it needs Blender running with a GUI-side add-on, and there is no Blender on the server; Manim, WhisperX and MoviePy because the render server has python3 but no `pip3`, and each pulls either system libraries (cairo, pango) or a torch-sized download.
- Nothing here requires a paid key or a login. That is why the installed list is short, not an oversight.

## Rules that do not change

- One face, one palette, the navy and paper ground, cyan as the only accent: a library's defaults never win over the doctrine in `SKILL.md`.
- Anything time-based (Motion, React Spring, Lottie Web, Anime.js) must be driven from `useCurrentFrame`, never from its own clock, or the render stops being deterministic.
- A library that cannot sit inside our panel surface is the wrong library for that beat.
