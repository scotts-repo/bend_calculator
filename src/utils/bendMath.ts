export const DEFAULT_K_FACTOR = 0.445;

export function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function calcSetBack(r: number, t: number, angleDeg: number): number {
  const halfAngleRad = degToRad(angleDeg) / 2;
  return (r + t) * Math.tan(halfAngleRad);
}

export function calcBendAllowance(
  r: number,
  t: number,
  angleDeg: number,
  k = DEFAULT_K_FACTOR
): number {
  return ((Math.PI * angleDeg) / 180) * (r + k * t);
}

export function calcBendDeduction(sb: number, ba: number): number {
  return 2 * sb - ba;
}

export interface BendResult {
  sb: number;
  ba: number;
  bd: number;
  halfBd: number;
}

export function calculateBend(
  t: number,
  r: number,
  a: number,
  k = DEFAULT_K_FACTOR
): BendResult {
  const sb = calcSetBack(r, t, a);
  const ba = calcBendAllowance(r, t, a, k);
  const bd = calcBendDeduction(sb, ba);
  return {
    sb,
    ba,
    bd,
    halfBd: bd / 2,
  };
}

export interface AngleResult {
  fp: number;
  b: number;
}

export function calculateAngle(
  t: number,
  r: number,
  a: number,
  leg1: number,
  leg2: number,
  k = DEFAULT_K_FACTOR
): AngleResult {
  const { bd } = calculateBend(t, r, a, k);
  return {
    fp: leg1 + leg2 - bd,
    b: leg1 - bd / 2,
  };
}

export interface UChannelResult {
  fp: number;
  b1: number;
  b2: number;
}

export function calculateUChannel(
  t: number,
  r: number,
  a1: number,
  a2: number,
  leg1: number,
  leg2: number,
  leg3: number,
  k = DEFAULT_K_FACTOR
): UChannelResult {
  const bend1 = calculateBend(t, r, a1, k);
  const bend2 = calculateBend(t, r, a2, k);
  const fp = leg1 + leg2 + leg3 - bend1.bd - bend2.bd;
  const b2 = leg1 - bend1.bd / 2;
  const b1 = leg1 + leg2 - bend1.bd - bend2.bd / 2;
  return { fp, b1, b2 };
}

export interface LeafBrakeResult {
  fp: number;
  slOut: number;
  slIn: number;
}

export function calculateLeafBrake(
  t: number,
  r: number,
  a: number,
  leg1: number,
  leg2: number,
  k = DEFAULT_K_FACTOR
): LeafBrakeResult {
  const sb = calcSetBack(r, t, a);
  const ba = calcBendAllowance(r, t, a, k);
  const bd = calcBendDeduction(sb, ba);
  return {
    fp: leg1 + leg2 - bd,
    slOut: leg1 - sb + ba - r,
    slIn: leg1 - sb + r,
  };
}

export function calculateHolesDistance(r: number, h: number): number {
  if (!Number.isFinite(r) || !Number.isFinite(h) || h < 2) {
    return 0;
  }
  return 2 * r * Math.sin(Math.PI / h);
}

export function formatDim(val: number, decimals = 3): string {
  if (!Number.isFinite(val)) return '—';
  const rounded = Math.abs(val) < 1e-9 ? 0 : val;
  return rounded.toFixed(decimals);
}

export function parseNumericInput(raw: string, fallback = 0): number {
  const cleaned = raw.trim();
  if (cleaned === '' || cleaned === '.' || cleaned === '-') return fallback;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : fallback;
}
