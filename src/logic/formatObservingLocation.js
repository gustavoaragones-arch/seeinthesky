/**
 * Human editorial location line (no coordinates).
 */
export function formatObservingLocation(rawLabel) {
  if (!rawLabel) return rawLabel;

  if (rawLabel === 'Tap auto-detect to match tonight to your sky.') return rawLabel;
  if (rawLabel === 'Locating your area…') return rawLabel;
  if (rawLabel.startsWith('Tonight ')) return rawLabel;

  if (rawLabel === 'A general night sky') return 'Tonight with a general sky in mind';
  if (rawLabel === 'Near your location') return 'Tonight near your location';

  return `Tonight around ${rawLabel}`;
}
