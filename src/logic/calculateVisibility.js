import {
  angularSeparationDeg,
  julianDate,
  moonGeocentricRaDecHoursDeg,
  moonIlluminatedFraction,
  planetGeocentricRaDecHoursDeg,
  raDecToAltAzDeg,
} from './astronomyHelpers.js';

const TELESCOPE_APERTURE_SCORE = {
  small_telescope: 0.45,
  medium_telescope: 0.7,
  large_telescope: 1.0,
};

function magnitudeToBrightnessScore(mag) {
  const m = Math.min(12, Math.max(-15, mag));
  return Math.max(0, Math.min(1, (6.5 - m) / 12));
}

function altitudeToAltitudeScore(altDeg) {
  if (altDeg <= 0) return 0;
  if (altDeg >= 60) return 1;
  return altDeg / 60;
}

function localDateAtHour(baseDate, hourLocal) {
  const d = new Date(baseDate.getTime());
  d.setHours(hourLocal, 0, 0, 0);
  return d;
}

/** Scan local evening hours for approximate best time string. */
function bestLocalViewingLabel(latDeg, lonDegEast, raHours, decDeg, baseDate) {
  let bestH = 20;
  let bestAlt = -90;
  for (let h = 18; h <= 23; h++) {
    const t = localDateAtHour(baseDate, h);
    const { altDeg } = raDecToAltAzDeg(raHours, decDeg, latDeg, lonDegEast, t);
    if (altDeg > bestAlt) {
      bestAlt = altDeg;
      bestH = h;
    }
  }
  if (bestAlt <= 0) return 'Less well placed this evening';
  const ampm = bestH >= 12 ? 'PM' : 'AM';
  const display = bestH > 12 ? bestH - 12 : bestH === 0 ? 12 : bestH;
  return `Best viewed tonight: around ${display}:00 ${ampm}`;
}

/** One quiet trust line on select objects only (not every card). */
const OBJECT_TRUST_LINES = {
  jupiter: 'Jupiter often remains one of the easiest planets to spot.',
  moon: 'The Moon can change dramatically from night to night.',
  andromeda_galaxy: 'Darker skies can make a noticeable difference.',
};

function objectTrustLine(objectId) {
  return OBJECT_TRUST_LINES[objectId] ?? null;
}

function moonInterferencePenalty({
  objectKind,
  moonIllum,
  moonRaHours,
  moonDecDeg,
  targetRaHours,
  targetDecDeg,
}) {
  if (objectKind === 'moon') return 0;

  const sep = angularSeparationDeg(
    moonRaHours,
    moonDecDeg,
    targetRaHours,
    targetDecDeg
  );
  const sepFactor = Math.max(0, 1 - sep / 120);

  let faintWeight = 0.35;
  if (objectKind === 'dso') faintWeight = 1;
  else if (objectKind === 'mars') faintWeight = 0.45;
  else faintWeight = 0.25;

  return Math.max(0, Math.min(1, moonIllum * sepFactor * faintWeight));
}

function objectRaDecAtDate(objectDef, date) {
  const jd = julianDate(date);
  if (objectDef.kind === 'moon') return moonGeocentricRaDecHoursDeg(jd);
  if (objectDef.kind === 'jupiter') return planetGeocentricRaDecHoursDeg('jupiter', jd);
  if (objectDef.kind === 'saturn') return planetGeocentricRaDecHoursDeg('saturn', jd);
  if (objectDef.kind === 'mars') return planetGeocentricRaDecHoursDeg('mars', jd);
  if (objectDef.kind === 'venus') return planetGeocentricRaDecHoursDeg('venus', jd);
  return { raHours: objectDef.raHours, decDeg: objectDef.decDeg };
}

/**
 * Core visibility model (locked weights and thresholds).
 * visibility_score =
 *   (altitude_score * 0.4) +
 *   (brightness_score * 0.3) +
 *   (aperture_score * 0.2) -
 *   (moon_interference_penalty * 0.3)
 */
export function calculateVisibility(objectDef, context) {
  const { latDeg, lonDegEast, whenLocal, telescopeKey } = context;
  const aperture_score = TELESCOPE_APERTURE_SCORE[telescopeKey] ?? 0.7;

  const jd = julianDate(whenLocal);
  const moonIllum = moonIlluminatedFraction(jd);
  const moonPos = moonGeocentricRaDecHoursDeg(jd);
  const targetPos = objectRaDecAtDate(objectDef, whenLocal);

  const { altDeg } = raDecToAltAzDeg(
    targetPos.raHours,
    targetPos.decDeg,
    latDeg,
    lonDegEast,
    whenLocal
  );

  const altitude_score = altitudeToAltitudeScore(altDeg);
  const brightness_score = magnitudeToBrightnessScore(objectDef.representativeMagnitude);

  const moon_interference_penalty = moonInterferencePenalty({
    objectKind: objectDef.kind,
    moonIllum: moonIllum,
    moonRaHours: moonPos.raHours,
    moonDecDeg: moonPos.decDeg,
    targetRaHours: targetPos.raHours,
    targetDecDeg: targetPos.decDeg,
  });

  const visibility_score =
    altitude_score * 0.4 +
    brightness_score * 0.3 +
    aperture_score * 0.2 -
    moon_interference_penalty * 0.3;

  let visibility_status;
  if (visibility_score >= 0.6) visibility_status = 'visible';
  else if (visibility_score >= 0.4) visibility_status = 'difficult';
  else visibility_status = 'not_visible';

  const best_viewing_time = bestLocalViewingLabel(
    latDeg,
    lonDegEast,
    targetPos.raHours,
    targetPos.decDeg,
    whenLocal
  );

  const human_explanation = buildHumanExplanation(
    objectDef,
    visibility_status,
    telescopeKey
  );

  return {
    object_id: objectDef.id,
    object_name: objectDef.name,
    visibility_status,
    visibility_score,
    best_viewing_time,
    human_explanation,
    trust_line: objectTrustLine(objectDef.id),
  };
}

function telescopeLetter(telescopeKey) {
  if (telescopeKey === 'large_telescope') return 'l';
  if (telescopeKey === 'small_telescope') return 's';
  return 'm';
}

function pickExplanation(entry, letter) {
  if (typeof entry === 'string') return entry;
  return entry[letter] || entry.m || entry.s || entry.l;
}

/** Short, human copy keyed by object, status, and telescope category (no technical jargon). */
const EXPLANATIONS = {
  moon: {
    visible: {
      s: 'The Moon should feel bright, big, and easy to enjoy in a compact scope tonight.',
      m: 'The Moon should feel steady and rich with surface detail in a mid-sized scope tonight.',
      l: 'The Moon should feel immersive tonight — a calm, confident centerpiece.',
    },
    difficult:
      'The Moon is up, but haze or bright air may keep the view softer than usual tonight.',
    not_visible:
      'The Moon sits where the sky feels awkward tonight — better as a background note than the main event.',
  },
  jupiter: {
    visible: {
      s: 'Jupiter should look like a sharp jewel with a few moons visible if you slow down and breathe tonight.',
      m: 'Jupiter should show bands and moons with a steady, satisfying view in a mid-sized scope tonight.',
      l: 'Jupiter should look wide and relaxed, with moons nearby and room to linger tonight.',
    },
    difficult:
      'Jupiter is there, but it may ask for steadier hands and quieter air than usual tonight.',
    not_visible:
      'Jupiter is tucked into a tricky part of the sky tonight — save the chase for another evening.',
  },
  saturn: {
    visible: {
      s: 'Saturn should appear as a tidy dot with a whisper of rings if the night stays steady in a compact scope.',
      m: 'Saturn should show a clear ball with ring detail that rewards a patient eye in a mid-sized scope tonight.',
      l: "Saturn's rings should look crisp and easy to distinguish tonight.",
    },
    difficult:
      'Saturn may look small or fuzzy tonight unless the air turns unusually clear and steady.',
    not_visible: 'Saturn is not well placed for a relaxed, satisfying look tonight.',
  },
  mars: {
    visible: {
      s: 'Mars should read as a warm, tight dot of color in a compact scope tonight.',
      m: 'Mars should show a steadier disk with a richer hue in a mid-sized scope tonight.',
      l: 'Mars should offer a clearer disk and warmer tone in a bigger scope tonight.',
    },
    difficult:
      'Mars is faintly there tonight — worth it only if the sky feels unusually steady for you.',
    not_visible: 'Mars will likely appear too low or dim for a rewarding view tonight.',
  },
  venus: {
    visible: {
      s: 'Venus should blaze clean and bright, with a delicate shape visible in a compact scope tonight.',
      m: 'Venus should hold a calmer, clearer phase in a mid-sized scope with a steady sky tonight.',
      l: 'Venus should look poised and vivid with clearer shape in a bigger scope tonight.',
    },
    difficult:
      'Venus is bright, but low-sky shimmer may make a crisp look harder to hold tonight.',
    not_visible: 'Venus is not offering an easy, relaxed view from your sky tonight.',
  },
  orion_nebula: {
    visible: {
      s: 'The Orion Nebula should feel like a tiny cloud of mist waiting to brighten in a compact scope tonight.',
      m: 'The Orion Nebula should begin to feel silky and real in a mid-sized scope if skies stay dark tonight.',
      l: 'The Orion Nebula should feel luminous tonight, with room to drift into the glow in a bigger scope.',
    },
    difficult: 'A soft cloud of light is possible if your skies are truly dark tonight.',
    not_visible:
      'The nebula will likely stay shy unless your sky feels especially quiet and dark tonight.',
  },
  andromeda_galaxy: {
    visible: {
      s: 'Andromeda may feel like a fairy-tale smudge — still exciting if the night feels clear in a compact scope.',
      m: 'Andromeda should feel closer to a gentle oval of mist in a mid-sized scope on a darker night.',
      l: 'Andromeda should feel more like a real galaxy tonight with aperture and steady air on your side.',
    },
    difficult: 'You may catch a faint glow if skies around you are dark enough.',
    not_visible: 'Andromeda will likely stay too faint to feel satisfying from your sky tonight.',
  },
};

function buildHumanExplanation(objectDef, visibility_status, telescopeKey) {
  const letter = telescopeLetter(telescopeKey);
  const block = EXPLANATIONS[objectDef.id];
  if (!block) {
    return 'Tonight feels uncertain for this one — lean toward brighter, easier targets.';
  }
  const entry = block[visibility_status];
  return pickExplanation(entry, letter);
}

/** Use local evening reference time for “tonight” scoring. */
export function defaultTonightLocalReference(baseDate) {
  const d = new Date(baseDate.getTime());
  d.setHours(21, 0, 0, 0);
  return d;
}
