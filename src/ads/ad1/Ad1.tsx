import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {C, W, H} from '../../kit/palette';
import {amb, hit, io, lerp, ramp, track} from '../kit/anim';
import {InkCircle, MarkerLine, PaperGrain, Spray, Stroke, Tape} from '../kit/paint';
import {Frame} from '../kit/photo';
import {BandSwap, Stamp, StrokeFill, Word} from '../kit/morph';
import {CornerMark, Lockup} from '../kit/lockup';

// Ad 1 — «ورقة بتنفتح عالموقع». One world, no cut: a print of a closed shopfront taped
// to the paper, split by a coral stroke, the camera goes through the crack onto a real
// site, and the film folds back into the same crack at the last frame.

const FPS = 30;
export const AD1_FRAMES = 436;
const N = AD1_FRAMES;
const VOICE_FRAME = 81; // speech 1 of ad1.wav starts 0.302 s after its head

export const Ad1: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const p = f / (N - 1);
  const boil = f % 3;
  const drift = amb(p, 1, 2.0);
  const driftY = amb(p, 1, 1.4, 0.25);

  // ---- the print of the shopfront -------------------------------------------
  const printW = track(t, [
    [0, 1000],
    [0.55, 1008],
    [1.5, 1008],
    [2.4, 330],
    [2.95, 300],
    [12.5, 300],
    [13.6, 300],
    [13.95, 1008],
    [14.4, 1000],
  ]);
  const printH = printW * 1.408;
  const printX = track(t, [
    [0, 20],
    [0.55, 36],
    [1.5, 36],
    [2.4, 54],
    [2.95, 60],
    [12.5, 60],
    [13.6, 60],
    [13.95, 36],
    [14.4, 20],
  ]) + drift;
  const printY = track(t, [
    [0, 130],
    [1.5, 120],
    [2.4, 140],
    [2.95, 148],
    [12.5, 148],
    [13.6, 148],
    [13.95, 120],
    [14.4, 130],
  ]) + driftY;
  const printRot = track(t, [
    [0, -1.2],
    [2.4, -4],
    [2.95, -6],
    [12.5, -6],
    [13.6, -6],
    [13.95, -1.2],
    [14.4, -1.2],
  ]);

  // the split: the stroke that opens it, and the light behind it
  const gap = track(t, [
    [0, 0],
    [0.45, 0],
    [0.8, 86],
    [1.25, 175],
    [1.6, 215],
    [2.3, 215],
    [2.6, 0],
    [13.9, 0],
    [14.16, 150],
    [14.45, 0],
  ]);
  const strokeDraw = track(t, [
    [0, 0],
    [0.08, 0],
    [0.8, 1],
    [2.0, 1],
    [2.5, 0],
    [13.62, 0],
    [13.98, 1],
    [14.22, 1],
    [14.46, 0],
  ]);
  const splitX = printX + printW * 0.52;
  // the stroke becomes the torn edge as the crack opens, so the page behind it is seen
  const edgeK = ramp(t, 0.9, 1.7, io) * (1 - ramp(t, 14.1, 14.35, io));
  const strokeX = splitX - (gap / 2) * edgeK;
  const strokeW = lerp(146, 34, edgeK);

  // ---- the site, inside the crack then full frame ----------------------------
  const siteW = track(t, [
    [0, 0],
    [1.3, 0],
    [1.55, 190],
    [2.35, 640],
    [2.75, 1080],
    [2.85, 1080],
    [3.25, 620],
    [4.55, 620],
    [4.95, 600],
    [6.75, 600],
    [7.35, 1080],
    [8.55, 1080],
    [8.95, 430],
    [9.85, 430],
    [10.2, 0],
    [12.4, 0],
    [12.85, 0],
    [14.4, 0],
  ]);
  const siteCX = track(t, [
    [0, 540],
    [1.85, 540],
    [2.75, 540],
    [3.45, 540],
    [3.95, 540],
    [4.55, 540],
    [4.95, 370],
    [6.75, 370],
    [7.35, 540],
    [8.55, 540],
    [8.95, 275],
    [12.4, 275],
    [12.85, 540],
    [14.4, 540],
  ]);
  const siteY = track(t, [
    [0, 200],
    [1.85, 200],
    [2.35, 120],
    [2.75, 0],
    [2.85, 0],
    [3.25, 180],
    [4.55, 180],
    [4.95, 470],
    [6.75, 470],
    [7.35, 0],
    [8.55, 0],
    [8.95, 600],
    [12.4, 600],
    [12.85, 300],
    [14.4, 200],
  ]);
  const siteH = track(t, [
    [0, 1400],
    [1.85, 1400],
    [2.35, 1400],
    [2.75, 1920],
    [2.85, 1920],
    [3.25, 400],
    [4.55, 400],
    [4.95, 830],
    [6.75, 830],
    [7.35, 1920],
    [8.55, 1920],
    [8.95, 900],
    [12.4, 900],
    [12.85, 10],
    [14.4, 1400],
  ]);
  const siteRatio = track(t, [
    [0, 2.7],
    [1.85, 2.7],
    [2.85, 1],
    [14.4, 1],
  ]);
  const siteScroll = track(t, [
    [0, 0],
    [6.9, 0],
    [7.1, 0],
    [8.5, -1250],
    [12.4, -1250],
    [12.85, 0],
    [14.4, 0],
  ]);
  const siteImgW = siteW * siteRatio;

  // ---- two more prints land, one bigger than the other ----------------------
  const bW = track(t, [[0, 0], [5.05, 0], [5.35, 340], [9.85, 340], [10.2, 0]], hit);
  const cW = track(t, [[0, 0], [5.5, 0], [5.8, 360], [9.85, 360], [10.2, 0]], hit);

  // ---- the 3D slab: the same site on a phone, once per film -----------------
  const slabP = ramp(t, 8.85, 9.5, io);
  const slabGone = ramp(t, 10.05, 10.36, io);
  const slabW = 470 * slabP * (1 - slabGone);
  const slabH = 1010 * slabP * (1 - slabGone);
  const slabCX = lerp(275, 540, slabP);
  const slabCY = lerp(1040, 930, slabP) + amb(p, 1, 6, 0.1);
  const slabRY = lerp(-34, -9, slabP);
  const slabRX = lerp(10, 4, slabP);
  const cyanDraw = ramp(t, 9.0, 9.9, io);

  // ---- type -----------------------------------------------------------------
  const word1P = ramp(t, 3.0, 3.42, io);
  const circleP = ramp(t, 3.46, 3.82, io);
  const word2P = ramp(t, 3.6, 4.04, io);
  const typeCollapse = ramp(t, 4.35, 4.56, io);
  const typeScale = lerp(1, 0.04, typeCollapse);

  // the three words at 10.4 s, each one morphing out of the block before it
  const w1 = ramp(t, 10.4, 10.58, io);
  const w12 = ramp(t, 11.06, 11.44, io);
  const w23 = ramp(t, 11.7, 12.08, io);
  const wordsGone = ramp(t, 12.2, 12.42, io);
  const wordsScale = lerp(1, 0.05, wordsGone);

  // ---- the close, then the fold back into the crack -------------------------
  const lockP = ramp(t, 12.42, 12.86, io);
  const lockFold = ramp(t, 13.5, 13.98, io);
  const lockScale = lerp(1, 0.03, lockFold);
  const lockCX = lerp(540, splitX, lockFold);
  const lockCY = lerp(900, printY + printH * 0.5, lockFold);

  const leftClip = `inset(0px ${Math.max(0, W - (splitX - gap / 2))}px 0px 0px)`;
  const rightClip = `inset(0px 0px 0px ${Math.max(0, splitX + gap / 2)}px)`;

  const printImgW = printW * 1.878;
  const printScrollX = -(printImgW - printW) / 2;
  const printBorder = Math.max(0, printW * 0.022);

  return (
    <AbsoluteFill style={{backgroundColor: C.paper, overflow: 'hidden'}}>
      {/* light behind the paper, only visible through the crack */}
      {gap > 1 ? (
        <div
          style={{
            position: 'absolute',
            left: splitX - gap / 2,
            top: printY + 30,
            width: gap,
            height: printH - 60,
            background: '#FFFFFF',
            boxShadow: 'inset 0 0 46px rgba(11,16,32,0.13)',
          }}
        />
      ) : null}

      {/* the other two prints */}
      <Frame
        src="ads/site/site-b.png"
        x={870 - bW / 2}
        y={640}
        w={bW}
        h={bW * 1.4}
        rot={2.6}
        imgW={bW}
        imgH={bW * (2600 / 1080)}
        border={7}
        shadow={22}
        edge
        radius={2}
      />
      <Frame
        src="ads/site/site-c.png"
        x={320 - cW / 2}
        y={1290}
        w={cW}
        h={cW * 1.2}
        rot={-2.1}
        imgW={cW}
        imgH={cW * (2600 / 1080)}
        border={7}
        shadow={22}
        edge
        radius={2}
      />
      {/* the site, seen through the crack and then full frame */}
      <Frame
        src="ads/site/site-a.png"
        x={siteCX - siteW / 2}
        y={siteY}
        w={siteW}
        h={siteH}
        imgW={siteImgW}
        imgH={siteImgW * (2600 / 1080)}
        scrollX={-(siteImgW - siteW) / 2}
        scrollY={siteScroll}
        border={siteW > 200 ? 6 : 0}
        shadow={siteW > 200 ? 26 : 0}
        edge
        radius={2}
      />

      {bW > 60 ? (
        <>
          <Tape x={870 - bW * 0.36} y={628} w={bW * 0.34} h={30} rot={-6} opacity={0.85} />
          <Spray x={690} y={1140} colour={C.coral} seed={5} opacity={0.7} />
        </>
      ) : null}
      {cW > 60 ? (
        <>
          <Tape x={320 - cW * 0.34} y={1278} w={cW * 0.34} h={30} rot={5} opacity={0.85} />
          <Spray x={560} y={1600} colour={C.violet} seed={11} opacity={0.5} n={6} />
        </>
      ) : null}

      {/* the print, split down the middle by the stroke */}
      <div style={{position: 'absolute', inset: 0, clipPath: leftClip}}>
        <Frame
          src="ads/photo/shopfront.jpg"
          x={printX - gap / 2}
          y={printY}
          w={printW}
          h={printH}
          rot={printRot}
          imgW={printImgW}
          imgH={printH}
          scrollX={printScrollX}
          border={printBorder}
          shadow={printW > 500 ? 30 : 18}
          edge
        />
      </div>
      <div style={{position: 'absolute', inset: 0, clipPath: rightClip}}>
        <Frame
          src="ads/photo/shopfront.jpg"
          x={printX + gap / 2}
          y={printY}
          w={printW}
          h={printH}
          rot={printRot}
          imgW={printImgW}
          imgH={printH}
          scrollX={printScrollX}
          border={printBorder}
          shadow={printW > 500 ? 30 : 18}
          edge
        />
      </div>

      {/* tape holding the print down */}
      <Tape
        x={printX + printW * 0.06}
        y={printY - printW * 0.018}
        w={Math.max(90, printW * 0.19)}
        h={Math.max(26, printW * 0.05)}
        rot={-7}
        opacity={0.9}
      />

      {/* the coral stroke: the key mark, it splits the print and later the film */}
      {strokeDraw > 0.001 ? (
        <Stroke
          x0={strokeX}
          y0={printY - 40}
          x1={strokeX}
          y1={printY + printH + 40}
          width={strokeW}
          colour={C.coral}
          draw={strokeDraw}
          boil={boil}
          taperIn={0.52}
          taperOut={0.58}
          jitter={0.2}
        />
      ) : null}

      {/* the slab: one clean 3D body in the whole film */}
      {slabW > 2 ? (
        <div style={{position: 'absolute', inset: 0, perspective: 1700}}>
          <div
            style={{
              position: 'absolute',
              left: slabCX - slabW / 2,
              top: slabCY - slabH / 2,
              width: slabW,
              height: slabH,
              transform: `rotateY(${slabRY}deg) rotateX(${slabRX}deg)`,
              transformStyle: 'preserve-3d',
              borderRadius: slabW * 0.09,
              background: '#FBFAF6',
              boxShadow: `0 ${slabH * 0.06}px ${slabH * 0.09}px rgba(11,16,32,0.26), 0 2px 0 rgba(11,16,32,0.12)`,
              overflow: 'hidden',
            }}
          >
            <img
              src={staticFile('ads/site/site-a.png')}
              style={{position: 'absolute', left: 0, top: -slabW * 0.02, width: slabW, height: slabW * (2600 / 1080)}}
            />
          </div>
          <svg style={{position: 'absolute', inset: 0, width: W, height: H, overflow: 'visible'}}>
            <rect
              x={slabCX - slabW / 2 - 14}
              y={slabCY - slabH / 2 - 14}
              width={slabW + 28}
              height={slabH + 28}
              rx={slabW * 0.1}
              fill="none"
              stroke={C.cyan}
              strokeWidth={9}
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - cyanDraw}
              opacity={0.95}
            />
          </svg>
        </div>
      ) : null}

      {/* type: one shaped word, morphing, never scaled in place */}
      {word1P > 0 && typeCollapse < 1 ? (
        <div style={{position: 'absolute', inset: 0, transform: `scale(${typeScale})`, transformOrigin: '540px 1010px'}}>
          <StrokeFill text="موقعك" size={190} cx={540} cy={880} p={word1P} colour={C.ink} />
          <InkCircle cx={540} cy={880} rx={415} ry={132} colour={C.ink} weight={10} draw={circleP} boil={boil} turn={1.42 * Math.PI} />
        </div>
      ) : null}
      {word2P > 0 && typeCollapse < 1 ? (
        <div style={{position: 'absolute', inset: 0, transform: `scale(${typeScale})`, transformOrigin: '540px 1010px'}}>
          <Word
            text="فاضي؟"
            size={245}
            cx={540}
            cy={lerp(1275, 1175, word2P)}
            colour={C.ink}
            scale={lerp(0.62, 1, word2P)}
            clip={`inset(${(1 - word2P) * 100}% 0% 0% 0%)`}
          />
        </div>
      ) : null}

      {/* three words, each morphing out of the block before it */}
      {w1 > 0 && wordsGone < 1 ? (
        <div style={{position: 'absolute', inset: 0, transform: `scale(${wordsScale})`, transformOrigin: '540px 900px'}}>
          {w12 <= 0 ? <Stamp text="سريع." size={250} cx={540} cy={900} p={w1} colour={C.ink} /> : null}
          {w12 > 0 && w23 <= 0 ? (
            <BandSwap from="سريع." to="نضيف." size={250} cx={540} cy={900} p={w12} colour={C.ink} band={C.coral} />
          ) : null}
          {w23 > 0 ? <BandSwap from="نضيف." to="بيبيع." size={250} cx={540} cy={900} p={w23} colour={C.ink} band={C.coral} /> : null}
          <MarkerLine x0={320} y0={1082} x1={760} y1={1082} colour={C.coral} width={16} draw={ramp(t, 10.5, 10.82, io)} boil={boil} />
        </div>
      ) : null}

      {/* the close */}
      {lockP > 0 ? (
        <div style={{position: 'absolute', left: lockCX, top: lockCY, transform: `translate(-50%,-50%) scale(${lockScale})`}}>
          <Lockup cx={0} cy={0} size={240} p={lockP} colour={C.ink} />
        </div>
      ) : null}

      <PaperGrain variant={boil} opacity={0.55} />
      <CornerMark opacity={0.9} />

      <Sequence from={VOICE_FRAME} name="voice">
        <Audio src={staticFile('ads/voice/ad1.wav')} />
      </Sequence>
    </AbsoluteFill>
  );
};
