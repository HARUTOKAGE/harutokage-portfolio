import React from 'react';
import {Composition} from 'remotion';
import {HarutoKageIntro} from './HarutoKageIntro';

export const Root: React.FC = () => (
  <Composition
    id="HarutoKageIntro"
    component={HarutoKageIntro}
    durationInFrames={150}
    fps={30}
    width={1920}
    height={1080}
  />
);
