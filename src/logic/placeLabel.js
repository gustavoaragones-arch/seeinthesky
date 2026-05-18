/**
 * Client-side reverse lookup for a human place line (no coordinates).
 * Uses BigDataCloud client endpoint (browser CORS–friendly).
 */
export async function fetchApproxPlaceLabel(lat, lon) {
  try {
    const url = new URL('https://api.bigdatacloud.net/data/reverse-geocode-client');
    url.searchParams.set('latitude', String(lat));
    url.searchParams.set('longitude', String(lon));
    url.searchParams.set('localityLanguage', 'en');
    const res = await fetch(url.toString());
    if (!res.ok) return null;
    const data = await res.json();
    const city =
      data.city ||
      data.locality ||
      data.village ||
      data.town ||
      data.suburb ||
      data.county;
    const region = data.principalSubdivision || data.countryName;
    if (city && region) return `${city}, ${region}`;
    if (city) return city;
    if (region) return region;
    if (data.countryName) return data.countryName;
    return null;
  } catch {
    return null;
  }
}
