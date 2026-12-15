import {AbsoluteFill} from 'remotion';
import {C} from './palette';
import {Ground} from './Ground';
import {Playhead} from './Playhead';
import {Grain} from './Grain';

// Every dark beat is built through this wrapper, and the ground and the playhead are
// part of the wrapper rather than part of the shot.
//
// That is a correction, not a style: when each shot drew its own ground, one of them
// shipped without one and the argument went flat for eight seconds while the type
// faded in over flat black. A beat cannot now forget the thing that keeps it alive,
// because it does not own it.
export const Ink: React.FC<{
  frame: number;
  bg?: string;
  groundOpacity?: number;
  spacing?: number;
  radius?: number;
  speed?: number;
  playheadOpacity?: number;
  grain?: number;
  children?: React.ReactNode;
}> = ({
  frame,
  bg = C.ink,
  groundOpacity = 0.44,
  spacing = 38,
  radius = 5,
  speed = 3,
  playheadOpacity = 0.5,
  grain = 0.15,
  children,
}) => (
  <AbsoluteFill style={{backgroundColor: bg, overflow: 'hidden'}}>
    <Ground frame={frame} opacity={groundOpacity} spacing={spacing} radius={radius} speed={speed} />
    <Playhead frame={frame} opacity={playheadOpacity} />
    {children}
    <Grain frame={frame} opacity={grain} />
  </AbsoluteFill>
);
