import HeroSection from '../components/HeroSection.jsx';
import ResultsSection from '../components/ResultsSection.jsx';
import SEOHead from '../components/SEOHead.jsx';
import { useTonightRecommendations } from '../hooks/useTonightRecommendations.js';

export default function SeeTonight() {
  const tonight = useTonightRecommendations();

  return (
    <>
      <SEOHead
        title="What Can You Actually See Tonight? | See in the Sky"
        description="Find out what planets and objects may be worth observing tonight based on your location and telescope."
        path="/en/see-tonight"
      />
      <HeroSection
        locationLabel={tonight.locationLabel}
        locationHint={tonight.locationHint}
        isLocating={tonight.isLocating}
        telescopeKey={tonight.telescopeKey}
        onTelescopeChange={tonight.onTelescopeChange}
        onRequestLocation={tonight.onRequestLocation}
        onShowSky={tonight.onShowSky}
      />
      <p className="page__whisper">Some nights are unforgettable.</p>
      <ResultsSection results={tonight.results} />
    </>
  );
}
