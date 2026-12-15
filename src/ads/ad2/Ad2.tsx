import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {C, W, H} from '../../kit/palette';
import {amb, clamp01, hit, io, lerp, ramp, track} from '../kit/anim';
import {InkCircle, MarkerLine, PaperGrain, Spray, Stroke} from '../kit/paint';
import {Frame} from '../kit/photo';
import {BandSwap, StrokeFill, Word} from '../kit/morph';
import {CornerMark, Lockup} from '../kit/lockup';

// Ad 2 — «فكرة عالمناديل». A square drawn on paper with a pen lifts off the sheet and
// becomes a clean 3D body, the word for the idea turns into the word for the app, and
// eight real store icons land on the table. It closes on the lockup and folds back into
// the same drawn square at the last frame.

const FPS = 30;
export const AD2_FRAMES = 433;
const N = AD2_FRAMES;
const VOICE_FRAME = 141; // speech 1 of ad2.wav starts 0.289 s after its head

const PHOTO = {w: 2400, h: 1600};

export const Ad2: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const p = f / (N - 1);
  const boil = f % 3;
  const drift = amb(p, 1, 2.2);
  const driftY = amb(p, 1, 1.6, 0.3);

  // ---- the photograph: a camera, not a scale ---------------------------------
  const camS = track(t, [
    [0, 1.34],
    [1.5, 1.3],
    [3.2, 1.14],
    [13.5, 1.14],
    [14.0, 1.3],
    [14.4, 1.34],
  ]);
  const camX = track(t, [
    [0, 1420],
    [1.5, 1400],
    [3.2, 1360],
    [13.5, 1360],
    [14.4, 1420],
  ]);
  const camY = track(t, [
    [0, 1120],
    [1.5, 1080],
    [3.2, 900],
    [13.5, 900],
    [14.4, 1120],
  ]);
  // the photo as a card in the corner, from 3.2 s
  const cardP = ramp(t, 3.25, 4.4, io);
  const cardBack = ramp(t, 13.6, 14.1, io);
  const cardK = cardP * (1 - cardBack);
  const photoW = lerp(1080, 360, cardK);
  const photoH = lerp(1920, 600, cardK);
  const photoCX = lerp(540, 235, cardK) + drift * (1 - cardK);
  const photoCY = lerp(960, 350, cardK) + driftY * (1 - cardK);
  const photoImgW = lerp(PHOTO.w * camS, photoW * 1.5, cardK);
  const photoImgH = photoImgW * (PHOTO.h / PHOTO.w);
  // the camera never shows past the edge of the photograph
  const camScrollX = Math.min(0, Math.max(-(photoImgW - photoW), -(camX * camS - photoW / 2)));
  const camScrollY = Math.min(0, Math.max(-(photoImgH - photoH), -(camY * camS - photoH / 2)));
  const photoScrollX = lerp(camScrollX, -(photoImgW - photoW) / 2, cardK);
  const photoScrollY = lerp(camScrollY, -(photoImgH - photoH) / 2, cardK);
  const photoRot = lerp(0, -4, cardK);

  // where a native point of the photograph sits in the frame
  const toFrame = (nx: number, ny: number) => ({x: nx * camS + photoScrollX, y: ny * camS + photoScrollY});

  // ---- the drawn square -----------------------------------------------------
  const squareSide = 168;
  const sqC = toFrame(1500, 1170);
  const drawP = ramp(t, 0.12, 0.72, io);
  const liftP = ramp(t, 0.78, 1.55, io);
  const undraw = ramp(t, 14.15, 14.4, io);

  // ---- the 3D body ----------------------------------------------------------
  const bodyP = ramp(t, 1.5, 3.1, io);
  const bodyToGrid = ramp(t, 9.15, 10.5, io);
  const bodyGone = ramp(t, 12.3, 12.6, io);
  const bodyAppear = ramp(t, 0.74, 0.92, io);
  const bodyW = lerp(squareSide, 430, bodyP) * (1 - bodyGone) * bodyAppear;
  const bodyH = lerp(squareSide, 900, bodyP) * (1 - bodyGone) * bodyAppear;
  const bodyCX = lerp(sqC.x, 540, bodyP);
  const bodyCY = lerp(sqC.y - 40 * liftP, lerp(880, 1010, bodyToGrid), bodyP) - 26 * bodyAppear * (1 - bodyP);
  const bodyRY = lerp(0, -12, bodyP);
  const bodyRX = lerp(0, 5, bodyP);
  const bodyRZ = lerp(0, -2.5, bodyP);
  const violetTurn = ramp(t, 1.7, 2.9, io);
  const iconIn = ramp(t, 2.2, 2.8, io);

  // ---- eight real store icons land on the table ------------------------------
  const cells = [
    {x: 175, y: 830, r: -5},
    {x: 405, y: 848, r: 3},
    {x: 635, y: 826, r: -2},
    {x: 865, y: 852, r: 4},
    {x: 195, y: 1085, r: 4},
    {x: 425, y: 1102, r: -3},
    {x: 655, y: 1080, r: 2},
    {x: 885, y: 1106, r: -4},
  ];
  const iconIn0 = 7.05;
  const gridBlur = ramp(t, 9.3, 10.4, io) * 7;
  const gridDim = 1 - 0.45 * ramp(t, 9.3, 10.4, io);

  // ---- type -----------------------------------------------------------------
  const ideaP = ramp(t, 4.98, 5.34, io);
  const morphP = ramp(t, 5.86, 6.34, io);
  const typeGone = ramp(t, 6.75, 7.0, io);
  const line1 = ramp(t, 11.02, 11.4, io);
  const line2 = ramp(t, 11.62, 12.04, io);
  const sentenceGone = ramp(t, 12.3, 12.55, io);

  // ---- the close, and the fold back into the drawn square -------------------
  const lockP = ramp(t, 12.55, 13.0, io);
  const lockFold = ramp(t, 13.62, 14.05, io);
  const lockScale = lerp(1, 0.04, lockFold);
  const lockCX = lerp(540, sqC.x, lockFold);
  const lockCY = lerp(900, sqC.y, lockFold);

  return (
    <AbsoluteFill style={{backgroundColor: C.paper, overflow: 'hidden'}}>
      {/* the photograph */}
      <Frame
        src="ads/photo/napkin.jpg"
        x={photoCX - photoW / 2}
        y={photoCY - photoH / 2}
        w={photoW}
        h={photoH}
        rot={photoRot}
        imgW={photoImgW}
        imgH={photoImgH}
        scrollX={photoScrollX}
        scrollY={photoScrollY}
        border={cardK > 0.05 ? 7 * cardK : 0}
        shadow={cardK > 0.05 ? 24 * cardK : 0}
        edge={cardK > 0.05}
        radius={2}
      />

      {/* the marker square, drawn by hand on the paper, later lifted off it */}
      {undraw < 1 && cardK < 0.98 ? (
        <div style={{opacity: (1 - undraw) * (1 - ramp(t, 0.74, 0.95, io))}}>
          <MarkerLine
            x0={sqC.x - squareSide / 2}
            y0={sqC.y - squareSide / 2}
            x1={sqC.x + squareSide / 2}
            y1={sqC.y - squareSide / 2}
            colour={C.ink}
            width={11}
            draw={Math.min(1, drawP * 4)}
            boil={boil}
          />
          <MarkerLine
            x0={sqC.x + squareSide / 2}
            y0={sqC.y - squareSide / 2}
            x1={sqC.x + squareSide / 2}
            y1={sqC.y + squareSide / 2}
            colour={C.ink}
            width={11}
            draw={Math.min(1, Math.max(0, drawP * 4 - 1))}
            boil={boil}
          />
          <MarkerLine
            x0={sqC.x + squareSide / 2}
            y0={sqC.y + squareSide / 2}
            x1={sqC.x - squareSide / 2}
            y1={sqC.y + squareSide / 2}
            colour={C.ink}
            width={11}
            draw={Math.min(1, Math.max(0, drawP * 4 - 2))}
            boil={boil}
          />
          <MarkerLine
            x0={sqC.x - squareSide / 2}
            y0={sqC.y + squareSide / 2}
            x1={sqC.x - squareSide / 2}
            y1={sqC.y - squareSizeOffset(squareSide)}
            colour={C.ink}
            width={11}
            draw={Math.min(1, Math.max(0, drawP * 4 - 3))}
            boil={boil}
          />
        </div>
      ) : null}

      {/* eight real icons from his apps on the store */}
      <div style={{position: 'absolute', inset: 0, filter: gridBlur > 0.4 ? `blur(${gridBlur}px)` : undefined, opacity: gridDim}}>
        {cells.map((c, i) => {
          const k = ramp(t, iconIn0 + i * 0.14, iconIn0 + i * 0.14 + 0.3, hit);
          if (k <= 0) return null;
          const size = 176 * (0.82 + 0.18 * k);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: c.x - size / 2,
                top: c.y - size / 2 + (1 - k) * -46,
                width: size,
                height: size,
                transform: `rotate(${c.r * k}deg)`,
                opacity: Math.min(1, k * 2.4),
                borderRadius: size * 0.235,
                boxShadow: '0 18px 30px rgba(11,16,32,0.20), 0 2px 0 rgba(11,16,32,0.10)',
                overflow: 'hidden',
                background: '#fff',
              }}
            >
              <img src={staticFile(`ads/icon/app-${i + 1}.png`)} style={{width: '100%', height: '100%', display: 'block'}} />
            </div>
          );
        })}
      </div>

      {/* the one clean 3D body: a drawn square that becomes a phone */}
      {bodyW > 2 ? (
        <div style={{position: 'absolute', inset: 0, perspective: 1500}}>
          <div
            style={{
              position: 'absolute',
              left: bodyCX - bodyW / 2,
              top: bodyCY - bodyH / 2,
              width: bodyW,
              height: bodyH,
              transform: `rotateY(${bodyRY}deg) rotateX(${bodyRX}deg) rotateZ(${bodyRZ}deg)`,
              transformStyle: 'preserve-3d',
              borderRadius: lerp(6, bodyW * 0.1, bodyP),
              background: C.paper,
              border: '2px solid rgba(11,16,32,0.16)',
              boxShadow: `0 ${lerp(6, 46, bodyP)}px ${lerp(10, 64, bodyP)}px rgba(11,16,32,${lerp(0.16, 0.28, bodyP)}), 0 2px 0 rgba(11,16,32,0.12)`,
              overflow: 'hidden',
            }}
          >
            {iconIn > 0 ? (
              <img
                src={staticFile('ads/icon/app-2.png')}
                style={{
                  position: 'absolute',
                  left: bodyW * 0.18,
                  top: bodyH * 0.34,
                  width: bodyW * 0.64,
                  height: bodyW * 0.64,
                  borderRadius: bodyW * 0.14,
                  opacity: iconIn,
                }}
              />
            ) : null}
          </div>
          {/* the violet stroke that wraps the body once */}
          <svg style={{position: 'absolute', inset: 0, width: W, height: H, overflow: 'visible'}}>
            <ellipse
              cx={bodyCX}
              cy={bodyCY}
              rx={bodyW * 0.78}
              ry={bodyH * 0.56}
              fill="none"
              stroke={C.violet}
              strokeWidth={13}
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - violetTurn}
              transform={`rotate(-14 ${bodyCX} ${bodyCY})`}
              opacity={violetTurn > 0 && violetTurn < 1 ? 1 : 0}
            />
          </svg>
        </div>
      ) : null}

      {/* «فكرة» becomes «تطبيق» on the same block */}
      {ideaP > 0 && typeGone < 1 ? (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - typeGone}}>
          {morphP <= 0 ? (
            <StrokeFill text="فكرة" size={250} cx={540} cy={980} p={ideaP} colour={C.ink} />
          ) : (
            <BandSwap from="فكرة" to="تطبيق" size={250} cx={540} cy={980} p={morphP} colour={C.ink} band={C.violet} bandWidth={18} />
          )}
          {morphP > 0 ? (
            <InkCircle cx={540} cy={980} rx={420} ry={150} colour={C.violet} weight={10} draw={ramp(t, 6.1, 6.6, io)} boil={boil} turn={0.1} />
          ) : null}
        </div>
      ) : null}

      {/* «من فكرة… لتطبيق عالستور.» — the second line morphs out of the first */}
      {line1 > 0 && sentenceGone < 1 ? (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - sentenceGone}}>
          <StrokeFill text="من فكرة…" size={160} cx={540} cy={850} p={line1} colour={C.ink} />
          {line2 > 0 ? (
            <BandSwap from="من فكرة…" to="لتطبيق عالستور." size={104} cx={540} cy={1120} p={line2} colour={C.ink} band={C.coral} bandWidth={14} />
          ) : null}
        </div>
      ) : null}

      {/* the close */}
      {lockP > 0 ? (
        <div style={{position: 'absolute', left: lockCX, top: lockCY, transform: `translate(-50%,-50%) scale(${lockScale})`}}>
          <Lockup cx={0} cy={0} size={240} p={lockP} colour={C.ink} />
        </div>
      ) : null}

      <PaperGrain variant={boil} opacity={0.55} />
      <CornerMark opacity={0.45} />

      <Sequence from={VOICE_FRAME} name="voice">
        <Audio src={staticFile('ads/voice/ad2.wav')} />
      </Sequence>
    </AbsoluteFill>
  );
};

// the fourth side of the drawn square closes a hair short, like a hand-drawn box
const squareSizeOffset = (side: number) => side / 2 - 6;
