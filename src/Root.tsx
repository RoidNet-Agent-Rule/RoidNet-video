import {Composition} from 'remotion';
import {Film} from './Film';
import timing from './timing.json';
import {AdsRoot} from './ads/Root';

export const RemotionRoot: React.FC = () => (
  <>
  <AdsRoot />
  <Composition
    id="RN002"
    component={Film}
    durationInFrames={timing.durationInFrames}
    fps={timing.fps}
    width={timing.width}
    height={timing.height}
  />
  </>
);
