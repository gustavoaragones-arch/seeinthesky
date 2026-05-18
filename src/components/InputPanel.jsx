export default function InputPanel({
  locationLabel,
  locationHint,
  isLocating,
  telescopeKey,
  onTelescopeChange,
  onRequestLocation,
}) {
  return (
    <div className={`input-panel ${isLocating ? 'input-panel--locating' : ''}`}>
      <div className="input-panel__block">
        <div className="input-panel__label-row">
          <span className="input-panel__label">Location</span>
          <button
            type="button"
            className="input-panel__link"
            onClick={onRequestLocation}
            disabled={isLocating}
            aria-busy={isLocating ? 'true' : 'false'}
          >
            {isLocating ? 'Locating…' : 'Auto-detect location'}
          </button>
        </div>
        <p className="input-panel__location-text">{locationLabel}</p>
        {locationHint ? <p className="input-panel__hint">{locationHint}</p> : null}
      </div>

      <div className="input-panel__block">
        <span className="input-panel__label">Telescope size</span>
        <div className="input-panel__scopes" role="group" aria-label="Telescope size">
          <label
            className={`scope-pill ${telescopeKey === 'small_telescope' ? 'scope-pill--active' : ''}`}
          >
            <input
              className="scope-pill__input"
              type="radio"
              name="telescope"
              value="small_telescope"
              checked={telescopeKey === 'small_telescope'}
              onChange={() => onTelescopeChange('small_telescope')}
            />
            <span className="scope-pill__text">Small Telescope</span>
          </label>
          <label
            className={`scope-pill ${telescopeKey === 'medium_telescope' ? 'scope-pill--active' : ''}`}
          >
            <input
              className="scope-pill__input"
              type="radio"
              name="telescope"
              value="medium_telescope"
              checked={telescopeKey === 'medium_telescope'}
              onChange={() => onTelescopeChange('medium_telescope')}
            />
            <span className="scope-pill__text">Medium Telescope</span>
          </label>
          <label
            className={`scope-pill ${telescopeKey === 'large_telescope' ? 'scope-pill--active' : ''}`}
          >
            <input
              className="scope-pill__input"
              type="radio"
              name="telescope"
              value="large_telescope"
              checked={telescopeKey === 'large_telescope'}
              onChange={() => onTelescopeChange('large_telescope')}
            />
            <span className="scope-pill__text">Large Telescope</span>
          </label>
        </div>
      </div>
    </div>
  );
}
