import {Composition} from 'remotion';
import {Film} from './Film';
import timing from './timing.json';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="RN002"
    component={Film}
    durationInFrames={timing.durationInFrames}
    fps={timing.fps}
    width={timing.width}
    height={timing.height}
  />
);
