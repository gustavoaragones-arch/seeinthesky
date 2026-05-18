import InputPanel from './InputPanel.jsx';

export default function HeroSection({
  locationLabel,
  locationHint,
  isLocating,
  telescopeKey,
  onTelescopeChange,
  onRequestLocation,
  onShowSky,
}) {
  return (
    <header className="hero">
      <div className="hero__shell">
        <div className="hero__readable">
          <h1 className="hero__title">What can you actually see tonight?</h1>
          <p className="hero__subtitle">
            Get instant sky visibility recommendations based on your location and telescope.
          </p>
        </div>
        <div className="hero__surface">
          <InputPanel
            locationLabel={locationLabel}
            locationHint={locationHint}
            isLocating={isLocating}
            telescopeKey={telescopeKey}
            onTelescopeChange={onTelescopeChange}
            onRequestLocation={onRequestLocation}
          />
        </div>
        <div className="hero__readable hero__readable--cta">
          <div className="hero__cta-wrap">
            <button type="button" className="hero__cta" onClick={onShowSky}>
              Show Tonight's Sky
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
