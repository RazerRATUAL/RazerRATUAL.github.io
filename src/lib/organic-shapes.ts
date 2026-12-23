export interface OrganicRadiiPair {
  outer: string;
  inner: string;
  hoverOuter: string;
  hoverInner: string;
}

export interface CornerStud {
  cx: number;
  cy: number;
  r: number;
  tint: string;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randFloat(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function formatRadii(vals: number[]): string {
  const [h1, h2, h3, h4, v1, v2, v3, v4] = vals;
  return `${h1}px ${h2}px ${h3}px ${h4}px / ${v1}px ${v2}px ${v3}px ${v4}px`;
}

/**
 * Generates a pair of randomized 8-value organic border-radius strings
 * for outer/inner nested glass frames plus a morphed hover silhouette.
 */
export function generateOrganicRadii(min = 18, max = 46): OrganicRadiiPair {
  const outerVals = Array.from({ length: 8 }, () => randInt(min, max));
  const innerVals = outerVals.map((v) => Math.max(10, v - 9));

  const hoverOuterVals = Array.from({ length: 8 }, () => randInt(min, max));
  const hoverInnerVals = hoverOuterVals.map((v) => Math.max(10, v - 9));

  return {
    outer: formatRadii(outerVals),
    inner: formatRadii(innerVals),
    hoverOuter: formatRadii(hoverOuterVals),
    hoverInner: formatRadii(hoverInnerVals),
  };
}

/**
 * Generates a closed, smooth wavy/scalloped SVG path in a 0..1000 viewBox
 * inset cleanly inside 16..984 so strokes never clip.
 */
export function generateRandomBorderPath(seed?: number): string {
  const base = seed !== undefined ? Math.abs(Math.sin(seed * 12.9898) * 43758.5453) % 1 : Math.random();
  const margin = 20;
  const corner = 44;
  const span = 1000 - (margin + corner) * 2;

  const makeEdgeWaves = (
    lobes: number,
    amp: number,
    phase: number,
    pointAt: (t: number, offset: number) => [number, number],
  ): string => {
    let seg = "";
    for (let i = 0; i < lobes; i++) {
      const t0 = i / lobes;
      const t1 = (i + 1) / lobes;
      const tm = (t0 + t1) / 2;
      const sign = (i + Math.round(phase)) % 2 === 0 ? 1 : -1;
      const waveAmp = amp * randFloat(0.75, 1.15) * sign;
      const [cx, cy] = pointAt(tm, waveAmp);
      const [ex, ey] = pointAt(t1, 0);
      seg += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
    }
    return seg;
  };

  const topLobes = randInt(4, 7);
  const rightLobes = randInt(4, 6);
  const bottomLobes = randInt(4, 7);
  const leftLobes = randInt(4, 6);
  const amp = randFloat(8, 16);

  const startX = margin + corner;
  const startY = margin;

  let d = `M ${startX.toFixed(1)} ${startY.toFixed(1)}`;

  // Top edge (left -> right)
  d += makeEdgeWaves(topLobes, amp, base * 4, (t, off) => [
    startX + t * span,
    margin + off,
  ]);

  // Top-right corner
  d += ` Q ${(1000 - margin).toFixed(1)} ${margin.toFixed(1)} ${(1000 - margin).toFixed(1)} ${(margin + corner).toFixed(1)}`;

  // Right edge (top -> bottom)
  d += makeEdgeWaves(rightLobes, amp, base * 7 + 1, (t, off) => [
    1000 - margin - off,
    margin + corner + t * span,
  ]);

  // Bottom-right corner
  d += ` Q ${(1000 - margin).toFixed(1)} ${(1000 - margin).toFixed(1)} ${(1000 - margin - corner).toFixed(1)} ${(1000 - margin).toFixed(1)}`;

  // Bottom edge (right -> left)
  d += makeEdgeWaves(bottomLobes, amp, base * 9 + 2, (t, off) => [
    1000 - margin - corner - t * span,
    1000 - margin - off,
  ]);

  // Bottom-left corner
  d += ` Q ${margin.toFixed(1)} ${(1000 - margin).toFixed(1)} ${margin.toFixed(1)} ${(1000 - margin - corner).toFixed(1)}`;

  // Left edge (bottom -> top)
  d += makeEdgeWaves(leftLobes, amp, base * 11 + 3, (t, off) => [
    margin + off,
    1000 - margin - corner - t * span,
  ]);

  // Top-left corner back to start
  d += ` Q ${margin.toFixed(1)} ${margin.toFixed(1)} ${startX.toFixed(1)} ${startY.toFixed(1)} Z`;

  return d;
}

const STUD_TINTS = [
  "rgba(168, 255, 255, 0.9)",
  "rgba(184, 255, 112, 0.9)",
  "rgba(255, 255, 255, 0.95)",
  "rgba(124, 232, 255, 0.88)",
];

/**
 * Generates iridescent glass bead coordinates along the organic rim.
 */
export function generateCornerStuds(count = 5): CornerStud[] {
  const anchors: [number, number][] = [
    [randInt(38, 110), randInt(16, 26)],
    [randInt(885, 962), randInt(16, 28)],
    [randInt(972, 984), randInt(460, 580)],
    [randInt(875, 960), randInt(972, 984)],
    [randInt(45, 130), randInt(972, 984)],
    [randInt(16, 28), randInt(420, 560)],
  ];

  return anchors.slice(0, count).map(([cx, cy], idx) => ({
    cx,
    cy,
    r: randFloat(4.5, 7.5),
    tint: STUD_TINTS[idx % STUD_TINTS.length],
  }));
}
