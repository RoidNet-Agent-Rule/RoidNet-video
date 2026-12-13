import React from 'react';
import { Card, Badge, Group, Stack, Text, Progress } from '@mantine/core';
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { display, PALETTE } from '../theme';

/**
 * A measurement panel: real data in, Mantine for the chrome, Recharts for the line.
 *
 * Beat: the speed and measurement beats, where a figure has to read as measured
 * rather than asserted. The panel is a dimensional panel per 00-graphic-standard
 * (Mantine supplies the surface and the shadow); the data is passed in and is
 * never invented inside the component.
 *
 * Determinism: Recharts animations are off, and the draw-on is a clip driven by
 * useCurrentFrame, so the same frame always renders the same chart.
 */
export type MetricPoint = { label: string; value: number };

export const MetricPanel: React.FC<{
  title: string;
  figure: string;
  unit?: string;
  note?: string;
  data: MetricPoint[];
  progress?: number;
  startFrame?: number;
  drawFrames?: number;
}> = ({ title, figure, unit, note, data, progress, startFrame = 0, drawFrames = 20 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = Math.max(0, Math.min(1, (frame - startFrame) / drawFrames));
  const eased = 1 - Math.pow(1 - p, 3);

  return (
    <Card
      withBorder
      padding="xl"
      radius={28}
      style={{
        width: 640,
        background: PALETTE.paper,
        borderColor: PALETTE.ink,
        boxShadow: `0 28px 60px ${PALETTE.ink}33`,
      }}
    >
      <Stack gap="sm">
        <Group justify="space-between" align="flex-start">
          <Text style={{ ...display(34), color: PALETTE.ink, letterSpacing: '-0.01em' }}>{title}</Text>
          <Badge radius="sm" style={{ background: PALETTE.cyan, color: PALETTE.ink }}>live</Badge>
        </Group>

        <Group align="baseline" gap={8}>
          <Text style={{ ...display(96), color: PALETTE.ink, lineHeight: 1 }}>{figure}</Text>
          {unit ? <Text style={{ ...display(34), color: PALETTE.ink, opacity: 0.6 }}>{unit}</Text> : null}
        </Group>

        <div style={{ height: 220, clipPath: `inset(0 ${100 - eased * 100}% 0 0)` }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="metricFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={PALETTE.cyan} stopOpacity={0.45} />
                  <stop offset="100%" stopColor={PALETTE.cyan} stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="label" tick={{ fill: PALETTE.ink, fontSize: 18, opacity: 0.55 }} axisLine={false} tickLine={false} />
              <YAxis hide domain={['dataMin', 'dataMax']} />
              <Area
                type="monotone"
                dataKey="value"
                stroke={PALETTE.ink}
                strokeWidth={4}
                fill="url(#metricFill)"
                isAnimationActive={false}
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {typeof progress === 'number' ? (
          <Progress
            value={Math.round(progress * eased * 100)}
            radius="sm"
            size={14}
            color="cyan"
            styles={{ root: { background: `${PALETTE.ink}14` } }}
          />
        ) : null}

        {note ? <Text style={{ ...display(20), color: PALETTE.ink, opacity: 0.6 }}>{note}</Text> : null}
      </Stack>
    </Card>
  );
};
