/** J2000 obliquity (radians) */
export const OBLIQUITY_J2000 = (23.439291 * Math.PI) / 180;

export function degToRad(d) {
  return (d * Math.PI) / 180;
}

export function radToDeg(r) {
  return (r * 180) / Math.PI;
}

export function normalizeAngleRad(a) {
  const twoPi = Math.PI * 2;
  let x = a % twoPi;
  if (x < -Math.PI) x += twoPi;
  if (x > Math.PI) x -= twoPi;
  return x;
}

export function normalizeAngleDeg(d) {
  let x = d % 360;
  if (x < -180) x += 360;
  if (x > 180) x -= 360;
  return x;
}

export function julianDate(date) {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + 1;
  const D =
    date.getUTCDate() +
    date.getUTCHours() / 24 +
    date.getUTCMinutes() / 1440 +
    date.getUTCSeconds() / 86400 +
    date.getUTCMilliseconds() / 86400000;

  let Y = y;
  let M = m;
  if (m <= 2) {
    Y -= 1;
    M += 12;
  }
  const A = Math.floor(Y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return (
    Math.floor(365.25 * (Y + 4716)) +
    Math.floor(30.6001 * (M + 1)) +
    D +
    B -
    1524.5
  );
}

/** Greenwich Mean Sidereal Time at JD (degrees). */
export function greenwichMeanSiderealTimeDeg(jd) {
  const T = (jd - 2451545.0) / 36525;
  let gmst =
    280.46061837 +
    360.98564736629 * (jd - 2451545.0) +
    0.000387933 * T * T -
    (T * T * T) / 38710000;
  gmst = gmst % 360;
  if (gmst < 0) gmst += 360;
  return gmst;
}

/** Local sidereal time in degrees (east longitude positive). */
export function localSiderealTimeDeg(jd, lonDegEast) {
  return normalizeAngleDeg(greenwichMeanSiderealTimeDeg(jd) + lonDegEast);
}

export function raDecToAltAzDeg(raHours, decDeg, latDeg, lonDegEast, date) {
  const jd = julianDate(date);
  const lstDeg = localSiderealTimeDeg(jd, lonDegEast);
  const raDeg = raHours * 15;
  let haDeg = lstDeg - raDeg;
  haDeg = normalizeAngleDeg(haDeg);

  const ha = degToRad(haDeg);
  const dec = degToRad(decDeg);
  const lat = degToRad(latDeg);

  const sinAlt =
    Math.sin(dec) * Math.sin(lat) + Math.cos(dec) * Math.cos(lat) * Math.cos(ha);
  const altRad = Math.asin(Math.min(1, Math.max(-1, sinAlt)));

  const y = -Math.cos(dec) * Math.sin(ha);
  const x =
    Math.cos(dec) * Math.cos(ha) * Math.sin(lat) - Math.sin(dec) * Math.cos(lat);
  let azRad = Math.atan2(y, x);
  azRad += Math.PI;
  return { altDeg: radToDeg(altRad), azDeg: radToDeg(azRad) };
}

export function angularSeparationDeg(ra1h, dec1d, ra2h, dec2d) {
  const d1 = degToRad(dec1d);
  const d2 = degToRad(dec2d);
  const a1 = degToRad(ra1h * 15);
  const a2 = degToRad(ra2h * 15);
  const cosC =
    Math.sin(d1) * Math.sin(d2) + Math.cos(d1) * Math.cos(d2) * Math.cos(a1 - a2);
  return radToDeg(Math.acos(Math.min(1, Math.max(-1, cosC))));
}

/**
 * Keplerian heliocentric J2000 equatorial position (AU) from NASA Table 1 (1800–2050).
 * row: [[a0,adot],[e0,edot],[I0,Idot],[L0,Ldot],[varpi0,varpidot],[Omega0,Omegadot]]
 */
export function keplerianHelioEquatorialAU(row, jd) {
  const T = (jd - 2451545.0) / 36525;
  const a = row[0][0] + row[0][1] * T;
  const e = row[1][0] + row[1][1] * T;
  const I = degToRad(row[2][0] + row[2][1] * T);
  const L = degToRad(row[3][0] + row[3][1] * T);
  const varpi = degToRad(row[4][0] + row[4][1] * T);
  const Omega = degToRad(row[5][0] + row[5][1] * T);
  const omega = varpi - Omega;
  let M = L - varpi;
  M = normalizeAngleRad(M);

  let E = M + e * Math.sin(M);
  for (let i = 0; i < 12; i++) {
    const dM = M - (E - e * Math.sin(E));
    const dE = dM / (1 - e * Math.cos(E));
    E += dE;
    if (Math.abs(dE) < 1e-12) break;
  }

  const xp = a * (Math.cos(E) - e);
  const yp = a * Math.sqrt(Math.max(0, 1 - e * e)) * Math.sin(E);

  const cosO = Math.cos(Omega);
  const sinO = Math.sin(Omega);
  const cosI = Math.cos(I);
  const sinI = Math.sin(I);
  const cosw = Math.cos(omega);
  const sinw = Math.sin(omega);

  const x1 = cosw * cosO - sinw * sinO * cosI;
  const x2 = -sinw * cosO - cosw * sinO * cosI;
  const y1 = cosw * sinO + sinw * cosO * cosI;
  const y2 = -sinw * sinO + cosw * cosO * cosI;
  const z1 = sinw * sinI;
  const z2 = cosw * sinI;

  const xecl = x1 * xp + x2 * yp;
  const yecl = y1 * xp + y2 * yp;
  const zecl = z1 * xp + z2 * yp;

  const eps = OBLIQUITY_J2000;
  const xeq = xecl;
  const yeq = Math.cos(eps) * yecl - Math.sin(eps) * zecl;
  const zeq = Math.sin(eps) * yecl + Math.cos(eps) * zecl;

  return { x: xeq, y: yeq, z: zeq };
}

export function xyzToRaDecHoursDeg(x, y, z) {
  const r = Math.sqrt(x * x + y * y + z * z);
  const ra = Math.atan2(y, x);
  const dec = Math.asin(z / r);
  let raHours = radToDeg(ra) / 15;
  if (raHours < 0) raHours += 24;
  return { raHours, decDeg: radToDeg(dec) };
}

/** NASA Table 1 rows (EM Bary, Venus, Mars, Jupiter, Saturn). */
export const ORBIT_EM = [
  [1.00000261, 0.00000562],
  [0.01671123, -0.00004392],
  [-0.00001531, -0.01294668],
  [100.46457166, 35999.37244981],
  [102.93768193, 0.32327364],
  [0.0, 0.0],
];

export const ORBIT_VENUS = [
  [0.72333566, 0.0000039],
  [0.00677672, -0.00004107],
  [3.39467605, -0.0007889],
  [181.9790995, 58517.81538729],
  [131.60246718, 0.00268329],
  [76.67984255, -0.27769418],
];

export const ORBIT_MARS = [
  [1.52371034, 0.00001847],
  [0.0933941, 0.00007882],
  [1.84969142, -0.00813131],
  [-4.55343205, 19140.30268499],
  [-23.94362959, 0.44441088],
  [49.55953891, -0.29257343],
];

export const ORBIT_JUPITER = [
  [5.202887, -0.00011607],
  [0.04838624, -0.00013253],
  [1.30439695, -0.00183714],
  [34.39644051, 3034.74612775],
  [14.72847983, 0.21252668],
  [100.47390909, 0.20469106],
];

export const ORBIT_SATURN = [
  [9.53667594, -0.0012506],
  [0.05386179, -0.00050991],
  [2.48599187, 0.00193609],
  [49.95424423, 1222.49362201],
  [92.59887831, -0.41897216],
  [113.66242448, -0.28867794],
];

/** Simplified geocentric Moon (Meeus Ch. 47 truncated). */
export function moonGeocentricRaDecHoursDeg(jd) {
  const T = (jd - 2451545.0) / 36525;
  const Lp = degToRad(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T);
  const D = degToRad(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T);
  const Ms = degToRad(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T);
  const Mp = degToRad(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T);
  const F = degToRad(93.272095 + 483202.0175233 * T - 0.0036539 * T * T);

  const lambdaDeg =
    radToDeg(Lp) +
    6.288774 * Math.sin(Mp) +
    1.274027 * Math.sin(2 * D - Mp) +
    0.658314 * Math.sin(2 * D) +
    0.213618 * Math.sin(2 * Mp) -
    0.185116 * Math.sin(Ms) -
    0.114336 * Math.sin(2 * F);

  const lambda = degToRad(lambdaDeg);

  const betaDeg =
    5.128189 * Math.sin(F) +
    0.280606 * Math.sin(Mp + F) +
    0.277693 * Math.sin(Mp - F) -
    0.173238 * Math.sin(2 * D - F) -
    0.055413 * Math.sin(2 * D + F - 2 * Mp) +
    0.071236 * Math.sin(2 * D - Mp) +
    0.173238 * Math.sin(2 * Mp);
  const beta = degToRad(betaDeg);

  const eps = OBLIQUITY_J2000 + degToRad(0.00256) * Math.cos(degToRad(193.4 - 476000 * T));

  const sl = Math.sin(lambda);
  const cl = Math.cos(lambda);
  const sb = Math.sin(beta);
  const cb = Math.cos(beta);

  const ra = Math.atan2(sl * Math.cos(eps) - Math.tan(beta) * Math.sin(eps), cl);
  const dec = Math.asin(sb * Math.cos(eps) + cb * Math.sin(eps) * sl);

  let raHours = radToDeg(ra) / 15;
  if (raHours < 0) raHours += 24;
  return { raHours, decDeg: radToDeg(dec) };
}

export function sunGeocentricRaDecHoursDeg(jd) {
  const earth = keplerianHelioEquatorialAU(ORBIT_EM, jd);
  return xyzToRaDecHoursDeg(-earth.x, -earth.y, -earth.z);
}

/** 0 = new moon, 1 = full moon, from Sun–Moon separation. */
export function moonIlluminatedFraction(jd) {
  const sun = sunGeocentricRaDecHoursDeg(jd);
  const moon = moonGeocentricRaDecHoursDeg(jd);
  const sepDeg = angularSeparationDeg(sun.raHours, sun.decDeg, moon.raHours, moon.decDeg);
  const elong = degToRad(Math.min(180, Math.max(0, sepDeg)));
  return (1 - Math.cos(elong)) * 0.5;
}

export function planetGeocentricRaDecHoursDeg(planetId, jd) {
  const earth = keplerianHelioEquatorialAU(ORBIT_EM, jd);
  let orbit;
  if (planetId === 'venus') orbit = ORBIT_VENUS;
  else if (planetId === 'mars') orbit = ORBIT_MARS;
  else if (planetId === 'jupiter') orbit = ORBIT_JUPITER;
  else if (planetId === 'saturn') orbit = ORBIT_SATURN;
  else return null;

  const p = keplerianHelioEquatorialAU(orbit, jd);
  return xyzToRaDecHoursDeg(p.x - earth.x, p.y - earth.y, p.z - earth.z);
}
