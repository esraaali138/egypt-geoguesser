const MAX_POINTS = 5000;
const SCALE_KM = 250;

export function calculatePoints(distanceKm: number): number {
  return Math.round(MAX_POINTS * Math.exp(-distanceKm / SCALE_KM));
}
