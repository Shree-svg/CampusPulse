import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {CampusPulsePromo} from './promo.jsx';

const Root = () => <>
  <Composition id="Promo-Landscape" component={CampusPulsePromo} durationInFrames={2250} fps={30} width={1920} height={1080} defaultProps={{portrait:false}} />
  <Composition id="Promo-Portrait" component={CampusPulsePromo} durationInFrames={2250} fps={30} width={1080} height={1920} defaultProps={{portrait:true}} />
</>;

registerRoot(Root);
