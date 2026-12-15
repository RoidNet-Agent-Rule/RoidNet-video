import React from 'react';
import {Composition} from 'remotion';
import {FontGate} from '../kit/FontGate';
import {Ad1, AD1_FRAMES} from './ad1/Ad1';
import {Ad2, AD2_FRAMES} from './ad2/Ad2';

const Ad1Film: React.FC = () => (
  <FontGate>
    <Ad1 />
  </FontGate>
);
const Ad2Film: React.FC = () => (
  <FontGate>
    <Ad2 />
  </FontGate>
);

export const AdsRoot: React.FC = () => (
  <>
    <Composition id="AD01" component={Ad1Film} durationInFrames={AD1_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="AD02" component={Ad2Film} durationInFrames={AD2_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
