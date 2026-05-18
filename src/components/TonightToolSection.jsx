import InputPanel from './InputPanel.jsx';
import ResultsSection from './ResultsSection.jsx';

export default function TonightToolSection({
  heading = 'What can you see tonight?',
  subline = 'Get instant sky visibility recommendations based on your location and telescope.',
  locationLabel,
  locationHint,
  isLocating,
  telescopeKey,
  onTelescopeChange,
  onRequestLocation,
  onShowSky,
  results,
}) {
  return (
    <section className="tonight-tool" aria-labelledby="tonight-tool-heading">
      <div className="tonight-tool__intro">
        <h2 id="tonight-tool-heading" className="tonight-tool__heading">
          {heading}
        </h2>
        {subline ? <p className="tonight-tool__subline">{subline}</p> : null}
      </div>
      <div className="tonight-tool__surface">
        <InputPanel
          locationLabel={locationLabel}
          locationHint={locationHint}
          isLocating={isLocating}
          telescopeKey={telescopeKey}
          onTelescopeChange={onTelescopeChange}
          onRequestLocation={onRequestLocation}
        />
      </div>
      <div className="tonight-tool__cta-wrap">
        <button type="button" className="hero__cta" onClick={onShowSky}>
          Show Tonight's Sky
        </button>
      </div>
      <ResultsSection results={results} />
    </section>
  );
}
