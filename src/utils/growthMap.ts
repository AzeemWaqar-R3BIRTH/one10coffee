import type { GrowthStation } from '../data/proposalData';

export interface NodeCoordinate {
  id: string;
  x: number;
  y: number;
}

/**
 * Computes 2D SVG coordinates for radial service stations around (cx, cy).
 * Used by both the interactive 2D Growth System and unit tests.
 */
export function computeNodePositions(
  stations: Pick<GrowthStation, 'id' | 'angleDeg' | 'baseRadius'>[],
  spreadFactor: number,
  cx = 300,
  cy = 240,
): NodeCoordinate[] {
  const clampedSpread = Math.max(0.65, Math.min(1.35, spreadFactor));
  return stations.map((station) => {
    const rad = (station.angleDeg * Math.PI) / 180;
    const r = station.baseRadius * clampedSpread;
    return {
      id: station.id,
      x: Math.round((cx + Math.cos(rad) * r) * 100) / 100,
      y: Math.round((cy + Math.sin(rad) * r) * 100) / 100,
    };
  });
}

export function filterStationsByCluster(
  stations: GrowthStation[],
  cluster: 'all' | 'brand' | 'traffic' | 'conversion',
): GrowthStation[] {
  if (cluster === 'all') return stations;
  return stations.filter((s) => s.cluster === cluster);
}

/**
 * Parses CSS rgb/rgba string and returns relative sRGB luminance (0 to 1).
 */
export function parseRgbLuminance(cssColor: string): number | null {
  const match = cssColor.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (!match) return null;
  const [, rRaw, gRaw, bRaw] = match;
  const r = Number(rRaw) / 255;
  const g = Number(gRaw) / 255;
  const b = Number(bRaw) / 255;
  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function isDarkSurface(cssColor: string): boolean {
  const lum = parseRgbLuminance(cssColor);
  if (lum === null) return false;
  return lum < 0.35;
}

/**
 * Clamped timeline progress [0, 1] for the 3D Break In Intro transition.
 */
export function getTimelineProgress(elapsedSec: number, durationSec: number): number {
  if (durationSec <= 0) return 1;
  return Math.max(0, Math.min(1, elapsedSec / durationSec));
}

export interface ShatterVector {
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
}

/**
 * Deterministic radial burst vectors for 3D crate shatter shards.
 */
export function computeShatterVectors(count: number): ShatterVector[] {
  const vectors: ShatterVector[] = [];
  for (let i = 0; i < count; i++) {
    const theta = (i / Math.max(1, count)) * Math.PI * 2;
    const elevation = ((i % 5) - 2) * 0.45 + 0.85;
    const speed = 3.2 + (i % 3) * 1.1;
    vectors.push({
      vx: Math.round(Math.cos(theta) * speed * 1000) / 1000,
      vy: Math.round(elevation * speed * 0.65 * 1000) / 1000,
      vz: Math.round(Math.sin(theta) * speed * 1000) / 1000,
      rx: ((i % 2 === 0 ? 1 : -1) * (2.5 + (i % 4) * 0.8)),
      ry: ((i % 3 === 0 ? -1 : 1) * (2.1 + (i % 3) * 0.9)),
    });
  }
  return vectors;
}
