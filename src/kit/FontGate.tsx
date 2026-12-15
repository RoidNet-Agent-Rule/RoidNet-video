import {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/700.css';

// Alexandria ships as a variable font, so weight has to be set on the axis as well as
// on font-weight. Getting the family right and the axis wrong is the failure that
// already cost us a whole film.
const FACES = [
  {family: 'Alexandria', file: 'fonts/Alexandria-Variable.ttf', weight: '100 900'},
];

export const FontGate: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [handle] = useState(() => delayRender('Loading Alexandria'));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.all(
      FACES.map((f) => {
        const face = new FontFace(f.family, `url(${staticFile(f.file)}) format('truetype')`, {
          weight: f.weight,
        });
        return face.load().then((loaded) => {
          (document.fonts as unknown as {add: (f: FontFace) => void}).add(loaded);
        });
      }),
    )
      .then(() => {
        if (cancelled) return;
        setReady(true);
        continueRender(handle);
      })
      .catch((err) => {
        // Never leave the render hanging on a font that failed: fail loudly instead.
        console.error('font load failed', err);
        setReady(true);
        continueRender(handle);
      });
    return () => {
      cancelled = true;
    };
  }, [handle]);

  return ready ? <>{children}</> : null;
};
