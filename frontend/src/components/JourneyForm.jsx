import { SAMPLE_SCENARIOS, TRANSFER_PREFERENCES } from '../data/sampleScenarios';

export function JourneyForm({
  journey,
  activeScenarioKey,
  onFieldChange,
  onSelectBuffer,
  onApplyPreset,
  onSubmit,
}) {
  const corePresets = Object.values(SAMPLE_SCENARIOS).filter(
  (item) =>
    item.category === 'core' ||
    item.key === 'unknown' ||
    item.key === 'cancelled',
 );
  return (
    <section className="search-dock" id="planner" aria-label="My Journey connection search">
      <div className="search-console">
        <div className="search-console-top">
          <div className="search-title-group">
            <h2>My Journey</h2>
            <p>Enter both trains, your interchange station, and walking buffer.</p>
          </div>

          <div className="preset-bar" role="group" aria-label="Quick sample scenarios">
            <span className="preset-label">Try sample:</span>
            <div className="preset-pills">
              {corePresets.map((preset) => (
                <button
                  key={preset.key}
                  type="button"
                  className={`preset-pill ${
                    activeScenarioKey === preset.key ? 'preset-pill--active' : ''
                  }`}
                  onClick={() => onApplyPreset(preset.key)}
                >
                  {preset.chipLabel}
                </button>
              ))}
            </div>
          </div>
        </div>

        <form className="search-form" onSubmit={onSubmit}>
          <div className="search-fields-row">
            <div className="search-field">
              <label htmlFor="firstTrain">First train number</label>
              <input
                id="firstTrain"
                name="firstTrain"
                type="text"
                inputMode="numeric"
                value={journey.firstTrain}
                onChange={onFieldChange}
                placeholder="e.g. 12123"
                required
              />
              <span className="field-caption">Inbound arriving train</span>
            </div>

            <div className="search-field">
              <label htmlFor="secondTrain">Connecting train number</label>
              <input
                id="secondTrain"
                name="secondTrain"
                type="text"
                inputMode="numeric"
                value={journey.secondTrain}
                onChange={onFieldChange}
                placeholder="e.g. 11029"
                required
              />
              <span className="field-caption">Onward connecting train</span>
            </div>

            <div className="search-field">
              <label htmlFor="station">Interchange station</label>
              <input
                id="station"
                name="station"
                type="text"
                value={journey.station}
                onChange={onFieldChange}
                placeholder="e.g. Pune Junction"
                required
              />
              <span className="field-caption">Station where you transfer</span>
            </div>

            <div className="search-field">
              <label htmlFor="date">Journey date</label>
              <input
                id="date"
                name="date"
                type="date"
                value={journey.date}
                onChange={onFieldChange}
                required
              />
              <span className="field-caption">Travel departure date</span>
            </div>
          </div>

          <div className="search-action-row">
            <div className="buffer-control">
              <div className="buffer-control-label">
                <span className="buffer-title">Transfer buffer preference</span>
                <span className="buffer-subtitle">
                  Time needed to exit your coach and reach the next platform
                </span>
              </div>

              <div
                className="buffer-segment"
                role="radiogroup"
                aria-label="Transfer buffer preference"
              >
                {TRANSFER_PREFERENCES.map((option) => {
                  const isSelected = journey.buffer === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      title={option.hint}
                      className={`buffer-pill ${
                        isSelected ? 'buffer-pill--selected' : ''
                      }`}
                      onClick={() => onSelectBuffer(option.value)}
                    >
                      <span className="buffer-pill-name">{option.label}</span>
                      <span className="buffer-pill-min mono">{option.minutes} min</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button className="btn-monitor" type="submit">
              Monitor Connection
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
