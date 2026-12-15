import {Config} from '@remotion/cli/config';

// Frames are the deliverable, so every frame must be lossless before ffmpeg sees it.
Config.setVideoImageFormat('png');
// Concurrency is left to the machine: a 1-core box and a 4-core runner both work.
// GitHub's runners have no GPU. swangle is the software GL path that works there.
Config.setChromiumOpenGlRenderer('swangle');
Config.setDelayRenderTimeoutInMilliseconds(120000);
