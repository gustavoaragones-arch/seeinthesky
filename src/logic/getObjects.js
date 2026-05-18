import { OBJECTS } from '../data/objects.js';
import { calculateVisibility, defaultTonightLocalReference } from './calculateVisibility.js';

/**
 * Returns enriched MVP objects for the current context.
 * @param {{ latDeg: number, lonDegEast: number, whenLocal: Date, telescopeKey: string }} context
 */
export function getObjects(context) {
  const ref = defaultTonightLocalReference(context.whenLocal);
  const ctx = { ...context, whenLocal: ref };

  const statusRank = (s) => {
    if (s === 'visible') return 0;
    if (s === 'difficult') return 1;
    return 2;
  };

  return OBJECTS.map((def) => calculateVisibility(def, ctx)).sort((a, b) => {
    const ra = statusRank(a.visibility_status);
    const rb = statusRank(b.visibility_status);
    if (ra !== rb) return ra - rb;
    if (b.visibility_score !== a.visibility_score) {
      return b.visibility_score - a.visibility_score;
    }
    return a.object_name.localeCompare(b.object_name);
  });
}
