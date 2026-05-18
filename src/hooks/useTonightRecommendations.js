import { useCallback, useMemo, useState } from 'react';
import { formatObservingLocation } from '../logic/formatObservingLocation.js';
import { fetchApproxPlaceLabel } from '../logic/placeLabel.js';
import { getObjects } from '../logic/getObjects.js';

const DEFAULT_LAT = 40.7128;
const DEFAULT_LON = -74.006;

export function useTonightRecommendations() {
  const [latDeg, setLatDeg] = useState(DEFAULT_LAT);
  const [lonDegEast, setLonDegEast] = useState(DEFAULT_LON);
  const [locationLabel, setLocationLabel] = useState('Tap auto-detect to match tonight to your sky.');
  const [locationStatus, setLocationStatus] = useState('idle');
  const [telescopeKey, setTelescopeKey] = useState('medium_telescope');
  const [results, setResults] = useState(null);

  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setLocationStatus('unavailable');
      setLocationLabel(formatObservingLocation('A general night sky'));
      return;
    }
    setLocationStatus('loading');
    setLocationLabel(formatObservingLocation('Locating your area…'));
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        setLatDeg(lat);
        setLonDegEast(lon);
        const place = await fetchApproxPlaceLabel(lat, lon);
        setLocationLabel(
          formatObservingLocation(place || 'Near your location')
        );
        setLocationStatus('ok');
      },
      () => {
        setLocationStatus('denied');
        setLocationLabel(formatObservingLocation('A general night sky'));
      },
      { enableHighAccuracy: false, maximumAge: 60_000, timeout: 12_000 }
    );
  }, []);

  const handleShowSky = useCallback(() => {
    const rows = getObjects({
      latDeg,
      lonDegEast,
      whenLocal: new Date(),
      telescopeKey,
    });
    setResults(rows);
  }, [latDeg, lonDegEast, telescopeKey]);

  const locationHint = useMemo(() => {
    if (locationStatus === 'loading')
      return 'Hang tight — we are matching tonight to where you are.';
    if (locationStatus === 'denied')
      return 'No worries — we will use a gentle, general night sky for you.';
    if (locationStatus === 'unavailable')
      return 'This browser cannot access location — we will use a general night sky.';
    return null;
  }, [locationStatus]);

  return {
    locationLabel,
    locationHint,
    isLocating: locationStatus === 'loading',
    telescopeKey,
    onTelescopeChange: setTelescopeKey,
    onRequestLocation: requestLocation,
    onShowSky: handleShowSky,
    results,
  };
}
