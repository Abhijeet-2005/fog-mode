import {
  RELIABILITY_MATRIX,
  RISK_THRESHOLD_RULES,
  SAMPLE_SCENARIOS,
} from '../data/sampleScenarios';
import { ConnectionTimeline } from './ConnectionTimeline';

const DASHBOARD_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'details', label: 'Train Details' },
  { id: 'intelligence', label: 'Connection Intelligence' },
  { id: 'alternatives', label: 'Alternatives' },
  { id: 'alerts', label: 'Alerts & Updates' },
  { id: 'simulation', label: 'Simulation' },
];

function formatDisplayDate(isoDate) {
  if (!isoDate) return 'No date selected';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function formatMarginValue(minutes) {
  if (typeof minutes !== 'number') return 'Unavailable';
  return minutes > 0 ? `+${minutes} min` : `${minutes} min`;
}

export function ConnectionDashboard({
  preview,
  countdown,
  activeTab,
  activeScenarioKey,
  stressDelayMinutes,
  lastRefreshedAt,
  alertFeed,
  cooldownInfo,
  onSelectTab,
  onSelectStressDelay,
  onSwitchScenario,
  onRefreshPreview,
  onTriggerTestAlert,
  onEditJourney,
}) {
  const {
    journey,
    routeMeta,
    timing,
    metrics,
    riskStatus,
    freshness,
    reasons,
    stationHistory,
    timetableReliable,
    alternatives,
    stressTests,
    bufferComparison,
    pollingMeta,
    isCancelled,
    isDiverted,
  } = preview;

  const tone = riskStatus.key;
  const marginText = formatMarginValue(metrics.connectionMarginMinutes);
  const availableText =
    typeof metrics.availableTransferMinutes === 'number'
      ? `${metrics.availableTransferMinutes} min`
      : 'Unavailable';

  const delayDisplay = isCancelled
    ? 'Cancelled'
    : isDiverted
      ? 'Diverted'
      : typeof timing.inboundDelayMinutes === 'number'
        ? timing.inboundDelayMinutes > 0
          ? `+${timing.inboundDelayMinutes} min`
          : 'On time'
        : 'Unavailable';

  const coreScenarios = Object.values(SAMPLE_SCENARIOS).filter((item) => item.category === 'core');
  const edgeScenarios = Object.values(SAMPLE_SCENARIOS).filter((item) => item.category === 'edge');

  return (
    <section className="section-block" id="monitor" aria-label="Connection monitoring workspace">
      <div className="dashboard-shell">
        {/* Always-Visible Pinned Risk Summary Header (Critical Info Never Hidden) */}
        <div className="pinned-header">
          <div className="pinned-route-group">
            <div className="pinned-route-title">
              <h2>
                Train <span className="mono">{journey.firstTrain}</span> →{' '}
                <span className="mono">{journey.secondTrain}</span>
              </h2>
              <span className={`risk-pill risk-pill--${tone}`}>{riskStatus.label}</span>
              <span className={`freshness-chip freshness-chip--${freshness.tone}`}>
                <span className="freshness-chip-dot" aria-hidden="true" />
                <span>{freshness.code}</span>
              </span>
            </div>
            <p className="pinned-route-meta">
              {journey.station} · {formatDisplayDate(journey.date)} · Margin:{' '}
              <strong className={`mono text-tone--${tone}`}>{marginText}</strong> ·{' '}
              {countdown.clockSourceLabel}:{' '}
              <strong className="mono">{countdown.clockDisplay}</strong>
            </p>
          </div>

          <div className="pinned-actions">
            <button type="button" className="btn-outline" onClick={onRefreshPreview}>
              Simulate refresh
            </button>
            <button type="button" className="btn-outline" onClick={onEditJourney}>
              Edit journey
            </button>
          </div>
        </div>

        {/* Focused Tab Navigation */}
        <div className="dashboard-tabs" role="tablist" aria-label="Monitoring views">
          {DASHBOARD_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`dashboard-tab ${isSelected ? 'dashboard-tab--active' : ''}`}
                onClick={() => onSelectTab(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW (Clean, Glanceable, Uncrowded) */}
        {activeTab === 'overview' && (
          <div className="tab-panel" role="tabpanel" aria-label="Overview">
            <div className={`overview-hero risk-border--${tone}`}>
              <div className="overview-status-col">
                <div className="overview-badges">
                  <span className={`risk-pill risk-pill--${tone}`}>{riskStatus.label}</span>
                  <span className="overview-pace-note">
                    {journey.bufferMeta.label} buffer ({journey.bufferMeta.minutes} min)
                  </span>
                </div>
                <h3>{riskStatus.headline}</h3>
                <p className="overview-summary">{riskStatus.summary}</p>
                <p className="overview-guidance">
                  <strong>Next step:</strong> {riskStatus.actionPrompt}
                </p>
              </div>

              <div className="overview-countdown-col">
                <div className="countdown-block">
                  <span className="countdown-label">
                    Countdown to connecting departure ({countdown.clockSourceLabel})
                  </span>
                  <strong className="countdown-value mono">
                    {countdown.departureCountdownFormatted}
                  </strong>
                  <span className="countdown-sub">
                    Inbound arrival in{' '}
                    <strong className="mono">{countdown.arrivalCountdownFormatted}</strong>
                  </span>
                </div>

                <div className="overview-key-numbers">
                  <div className="key-num-item">
                    <span>Expected Arrival</span>
                    <strong className="mono">{timing.expectedArrival || 'Unavailable'}</strong>
                    <small className="mono">{delayDisplay}</small>
                  </div>
                  <div className="key-num-item">
                    <span>Connecting Dep.</span>
                    <strong className="mono">
                      {timing.connectingScheduledDeparture || 'Unavailable'}
                      {timing.crossesMidnight ? ' (+1d)' : ''}
                    </strong>
                    <small>{routeMeta.outboundPlatformDisplay}</small>
                  </div>
                  <div className={`key-num-item key-num-item--${tone}`}>
                    <span>Connection Margin</span>
                    <strong className={`mono text-tone--${tone}`}>{marginText}</strong>
                    <small>Avail: {availableText}</small>
                  </div>
                </div>
              </div>
            </div>

            <ConnectionTimeline preview={preview} />
          </div>
        )}

        {/* TAB 2: CONNECTION INTELLIGENCE */}
        {activeTab === 'intelligence' && (
          <div className="tab-panel" role="tabpanel" aria-label="Connection Intelligence">
            <div className="intel-grid">
              {/* Delay Stress Testing */}
              <section className="panel-surface">
                <div className="panel-surface-head">
                  <div>
                    <h3>Delay Stress Testing</h3>
                    <p>
                      Preview how an extra +5, +10, or +15 min delay affects your connection
                      margin.
                    </p>
                  </div>
                  {stressDelayMinutes > 0 && (
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => onSelectStressDelay(0)}
                    >
                      Reset (+0m)
                    </button>
                  )}
                </div>

                <div className="stress-controls" role="group" aria-label="Extra delay test">
                  {[0, 5, 10, 15].map((extra) => (
                    <button
                      key={extra}
                      type="button"
                      className={`stress-btn mono ${
                        stressDelayMinutes === extra ? 'stress-btn--active' : ''
                      }`}
                      onClick={() => onSelectStressDelay(extra)}
                    >
                      {extra === 0 ? 'Baseline (+0m)' : `+${extra} min delay`}
                    </button>
                  ))}
                </div>

                <div className="stress-table">
                  {stressTests.map((row) => (
                    <div
                      key={row.extraMinutes}
                      className={`stress-row ${
                        stressDelayMinutes === row.extraMinutes ? 'stress-row--active' : ''
                      }`}
                    >
                      <span className="mono">
                        {row.extraMinutes === 0 ? 'Current' : `+${row.extraMinutes} min`}
                      </span>
                      <span className="mono">ETA {row.stressedArrival}</span>
                      <span className="mono">
                        {typeof row.stressedMargin === 'number'
                          ? `Margin ${formatMarginValue(row.stressedMargin)}`
                          : 'Margin Unavailable'}
                      </span>
                      <span className={`risk-pill risk-pill--${row.riskMeta.key}`}>
                        {row.riskMeta.label}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Transfer Buffer & Platform Uncertainty */}
              <section className="panel-surface">
                <div className="panel-surface-head">
                  <div>
                    <h3>Transfer Buffer &amp; Platform Analysis</h3>
                    <p>Compare Quick, Normal, and Slow paces against your available window.</p>
                  </div>
                </div>

                <div className="buffer-matrix">
                  {bufferComparison.map((item) => (
                    <div
                      key={item.value}
                      className={`buffer-row ${
                        journey.buffer === item.value ? 'buffer-row--selected' : ''
                      }`}
                    >
                      <div>
                        <strong>
                          {item.label} (<span className="mono">{item.minutes} min</span>)
                        </strong>
                        <p>{item.hint}</p>
                      </div>
                      <div className="buffer-row-right">
                        <span className="mono">{formatMarginValue(item.marginMinutes)}</span>
                        <span className={`risk-pill risk-pill--${item.riskMeta.key}`}>
                          {item.riskMeta.label}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="platform-uncertainty-box">
                  <h4>Platform Certainty Check</h4>
                  <p>
                    <strong>Inbound:</strong> {routeMeta.inboundPlatformDisplay}
                  </p>
                  <p>
                    <strong>Connecting:</strong> {routeMeta.outboundPlatformDisplay}
                  </p>
                </div>
              </section>
            </div>

            {/* Risk Explanation & Non-Overlapping Thresholds */}
            <div className="intel-grid">
              <section className="panel-surface">
                <div className="panel-surface-head">
                  <h3>Why This Connection Is {riskStatus.label}</h3>
                </div>
                <div className="formula-strip mono">
                  {typeof metrics.connectionMarginMinutes === 'number' ? (
                    <>
                      <span>{metrics.availableTransferMinutes} min available</span>
                      <span>−</span>
                      <span>{metrics.transferBufferMinutes} min buffer</span>
                      <span>=</span>
                      <strong className={`text-tone--${tone}`}>{marginText}</strong>
                    </>
                  ) : (
                    <span>Available time unavailable − {metrics.transferBufferMinutes} min buffer = Unknown</span>
                  )}
                </div>
                <ul className="reason-stack">
                  {reasons.map((item) => (
                    <li key={item.title} className={`reason-row reason-row--${item.severity}`}>
                      <strong>{item.title}</strong>
                      <p>{item.detail}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="panel-surface">
                <div className="panel-surface-head">
                  <h3>Risk Classification Thresholds</h3>
                </div>
                <div className="threshold-list">
                  {RISK_THRESHOLD_RULES.map((rule) => (
                    <div key={rule.key} className="threshold-row">
                      <span className={`risk-pill risk-pill--${rule.key}`}>{rule.label}</span>
                      <div>
                        <strong className="mono">{rule.rule}</strong>
                        <p>{rule.guidance}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {/* TAB 3: TRAIN DETAILS (Station-wise Delay History & Timings) */}
        {activeTab === 'details' && (
          <div className="tab-panel" role="tabpanel" aria-label="Train Details">
            <div className="details-pair">
              <section className="panel-surface">
                <span className="detail-kicker">Inbound Service</span>
                <h3 className="mono">Train {journey.firstTrain}</h3>
                <dl className="detail-specs">
                  <div>
                    <dt>Operational Status</dt>
                    <dd className="mono">{preview.operationalStatus}</dd>
                  </div>
                  <div>
                    <dt>Scheduled Arrival ({journey.station})</dt>
                    <dd className="mono">{timing.scheduledArrival || 'Unavailable'}</dd>
                  </div>
                  <div>
                    <dt>Expected Arrival</dt>
                    <dd className="mono">{timing.expectedArrival || 'Unavailable'}</dd>
                  </div>
                  <div>
                    <dt>Inbound Delay</dt>
                    <dd className="mono">{delayDisplay}</dd>
                  </div>
                  <div>
                    <dt>Arrival Platform</dt>
                    <dd>{routeMeta.inboundPlatformDisplay}</dd>
                  </div>
                </dl>
              </section>

              <section className="panel-surface">
                <span className="detail-kicker">Connecting Service</span>
                <h3 className="mono">Train {journey.secondTrain}</h3>
                <dl className="detail-specs">
                  <div>
                    <dt>Interchange Station</dt>
                    <dd>{journey.station}</dd>
                  </div>
                  <div>
                    <dt>Scheduled Departure</dt>
                    <dd className="mono">
                      {timing.connectingScheduledDeparture || 'Unavailable'}
                      {timing.crossesMidnight ? ' (+1 day)' : ''}
                    </dd>
                  </div>
                  <div>
                    <dt>Available Transfer Window</dt>
                    <dd className="mono">{availableText}</dd>
                  </div>
                  <div>
                    <dt>Your Transfer Buffer</dt>
                    <dd className="mono">
                      {metrics.transferBufferMinutes} min ({journey.bufferMeta.label})
                    </dd>
                  </div>
                  <div>
                    <dt>Departure Platform</dt>
                    <dd>{routeMeta.outboundPlatformDisplay}</dd>
                  </div>
                </dl>
              </section>
            </div>

            <section className="panel-surface">
              <div className="panel-surface-head">
                <div>
                  <h3>Station-Wise Delay History (Inbound Train {journey.firstTrain})</h3>
                  <p>Scheduled versus reported/expected timings along the inbound route.</p>
                </div>
              </div>

              {stationHistory.length > 0 ? (
                <div className="history-table-wrap">
                  <table className="history-table">
                    <thead>
                      <tr>
                        <th>Station</th>
                        <th>Scheduled</th>
                        <th>Reported / Expected</th>
                        <th>Delay</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stationHistory.map((stop) => (
                        <tr key={stop.station}>
                          <td>
                            <strong>{stop.station}</strong>
                          </td>
                          <td className="mono">{stop.scheduled}</td>
                          <td className="mono">{stop.reported}</td>
                          <td className="mono">
                            {typeof stop.delayMinutes === 'number'
                              ? stop.delayMinutes > 0
                                ? `+${stop.delayMinutes} min`
                                : '0 min'
                              : 'Unavailable'}
                          </td>
                          <td>{stop.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty-state-box">
                  <strong>Station-wise delay history unavailable</strong>
                  <p>
                    No intermediate station running log is available for this scenario. Verify
                    current train location through official railway enquiry.
                  </p>
                </div>
              )}
            </section>
          </div>
        )}

        {/* TAB 4: ALTERNATIVES */}
        {activeTab === 'alternatives' && (
          <div className="tab-panel" role="tabpanel" aria-label="Alternatives">
            <section className="panel-surface">
              <div className="panel-surface-head">
                <div>
                  <h3>Next Connecting Services from {journey.station}</h3>
                  <p>
                    Shown only when reliable timetable data is available. Seat availability is never
                    checked or implied.
                  </p>
                </div>
                <span className={`freshness-chip freshness-chip--${freshness.tone}`}>
                  <span className="freshness-chip-dot" aria-hidden="true" />
                  <span>{freshness.code}</span>
                </span>
              </div>

              {timetableReliable && alternatives.length > 0 ? (
                <div className="alternatives-stack">
                  {alternatives.map((alt) => (
                    <article key={alt.trainNumber} className="alt-item">
                      <div className="alt-item-main">
                        <span className="alt-train-badge mono">{alt.trainNumber}</span>
                        <div>
                          <h4>{alt.serviceName}</h4>
                          <p className="alt-item-sub">
                            {alt.platformDisplay} · {alt.timetableStatus}
                          </p>
                          <p className="alt-item-note">{alt.note}</p>
                        </div>
                      </div>

                      <div className="alt-item-times">
                        <strong className="mono alt-dep-time">{alt.departureTime}</strong>
                        <span className="alt-wait mono">
                          {typeof alt.waitAfterArrivalMinutes === 'number'
                            ? `Wait: ${alt.waitAfterArrivalMinutes} min`
                            : 'Wait: Unavailable'}
                        </span>
                        <span className="alt-margin-tag mono">
                          {typeof alt.marginMinutes === 'number'
                            ? `Margin: ${formatMarginValue(alt.marginMinutes)}`
                            : 'Margin: Unavailable'}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="empty-state-box">
                  <strong>Verified alternative timetable unavailable</strong>
                  <p>
                    Reliable onward timetable options are unavailable for this state. Check
                    station departure boards for confirmed next services.
                  </p>
                </div>
              )}
            </section>
          </div>
        )}

        {/* TAB 5: ALERTS & UPDATES */}
        {activeTab === 'alerts' && (
          <div className="tab-panel" role="tabpanel" aria-label="Alerts and Updates">
            <div className="intel-grid">
              {/* Notification History & Cooldown Prevention */}
              <section className="panel-surface">
                <div className="panel-surface-head">
                  <div>
                    <h3>Passenger Alerts &amp; Cooldown Guard</h3>
                    <p>
                      Prevents duplicate alert spam during rapid polling using a simulated 5-minute
                      cooldown window.
                    </p>
                  </div>
                  <button type="button" className="btn-outline" onClick={onTriggerTestAlert}>
                    Test alert cooldown
                  </button>
                </div>

                <div className="cooldown-banner">
                  <strong>Cooldown Status:</strong>{' '}
                  {cooldownInfo.lastSuppressed
                    ? `Duplicate alert suppressed (${cooldownInfo.suppressedCount} suppressed during active cooldown).`
                    : cooldownInfo.lastTriggeredAt
                      ? `Last simulated alert sent at ${cooldownInfo.lastTriggeredAt}. Repeat triggers within cooldown will be suppressed.`
                      : 'Ready — trigger a test alert to verify duplicate suppression.'}
                </div>

                <ul className="alert-feed">
                  {alertFeed.map((alert) => (
                    <li
                      key={alert.id}
                      className={`alert-feed-item alert-feed-item--${alert.severity}`}
                    >
                      <div className="alert-feed-top">
                        <strong>{alert.type}</strong>
                        <span className="mono">{alert.time}</span>
                      </div>
                      <p>{alert.message}</p>
                    </li>
                  ))}
                </ul>
              </section>

              {/* System Reliability & Backend Boundary */}
              <section className="panel-surface">
                <div className="panel-surface-head">
                  <div>
                    <h3>Data Reliability &amp; System Status</h3>
                    <p>Transparent breakdown of live readiness versus current frontend preview.</p>
                  </div>
                  <span className={`freshness-chip freshness-chip--${freshness.tone}`}>
                    <span className="freshness-chip-dot" aria-hidden="true" />
                    <span>{freshness.code}</span>
                  </span>
                </div>

                <dl className="detail-specs">
                  <div>
                    <dt>Data Freshness State</dt>
                    <dd className="mono">{freshness.code}</dd>
                  </div>
                  <div>
                    <dt>Data Source</dt>
                    <dd>{pollingMeta.sourceLabel}</dd>
                  </div>
                  <div>
                    <dt>Last Successful Poll</dt>
                    <dd className="mono">
                      {lastRefreshedAt
                        ? `Simulated refresh at ${lastRefreshedAt}`
                        : 'Not polled (No live backend)'}
                    </dd>
                  </div>
                  <div>
                    <dt>Polling Interval</dt>
                    <dd>{pollingMeta.intervalLabel}</dd>
                  </div>
                  <div>
                    <dt>API Health</dt>
                    <dd>{pollingMeta.apiHealthLabel}</dd>
                  </div>
                  <div>
                    <dt>Stale-Data Status</dt>
                    <dd>{pollingMeta.staleLabel}</dd>
                  </div>
                </dl>

                <div className="capability-split">
                  <div>
                    <h4>Implemented Today (Frontend)</h4>
                    <ul>
                      {RELIABILITY_MATRIX.implemented.map((entry) => (
                        <li key={entry}>{entry}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>Planned Backend (Python + AWS)</h4>
                    <ul>
                      {RELIABILITY_MATRIX.plannedBackend.map((entry) => (
                        <li key={entry}>{entry}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            </div>
          </div>
        )}

        {/* TAB 6: SIMULATION */}
        {activeTab === 'simulation' && (
          <div className="tab-panel" role="tabpanel" aria-label="Simulation">
            <section className="panel-surface">
              <div className="panel-surface-head">
                <div>
                  <h3>Simulation &amp; Edge-Case Testing</h3>
                  <p>
                    Explore risk thresholds and edge cases locally. Simulated scenarios never
                    claim LIVE railway status.
                  </p>
                </div>
                <span className="freshness-chip freshness-chip--sample">
                  <span className="freshness-chip-dot" aria-hidden="true" />
                  <span>SAMPLE / SIMULATED</span>
                </span>
              </div>

              <div className="sim-group">
                <h4>Core Risk Threshold Scenarios</h4>
                <div className="sim-grid">
                  {coreScenarios.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      className={`sim-chip ${
                        activeScenarioKey === item.key ? 'sim-chip--active' : ''
                      }`}
                      onClick={() => onSwitchScenario(item.key)}
                    >
                      {item.chipLabel}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sim-group">
                <h4>Operational Edge Cases (Cancellation, Diversion, Stale Data, Midnight)</h4>
                <div className="sim-grid">
                  {edgeScenarios.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      className={`sim-chip ${
                        activeScenarioKey === item.key ? 'sim-chip--active' : ''
                      }`}
                      onClick={() => onSwitchScenario(item.key)}
                    >
                      {item.chipLabel}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sim-clock-card">
                <div>
                  <span className="detail-kicker">{countdown.clockSourceLabel}</span>
                  <div className="sim-clock-readout mono">{countdown.clockDisplay}</div>
                  <p>
                    Calculated countdown to arrival:{' '}
                    <strong className="mono">{countdown.arrivalCountdownFormatted}</strong> · To
                    connecting departure:{' '}
                    <strong className="mono">{countdown.departureCountdownFormatted}</strong>
                  </p>
                </div>
                <div className="sim-clock-actions">
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={onRefreshPreview}
                  >
                    Simulate refresh
                  </button>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => onSelectTab('overview')}
                  >
                    Inspect in Overview →
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </section>
  );
}
