export function ConnectionTimeline({ preview }) {
  const { journey, routeMeta, timing, metrics, riskStatus, isCancelled, isDiverted } = preview;
  const tone = riskStatus.key;
  const hasWindow =
    typeof metrics.availableTransferMinutes === 'number' &&
    typeof metrics.connectionMarginMinutes === 'number';

  const delayText = isCancelled
    ? 'Cancelled'
    : isDiverted
      ? 'Diverted'
      : typeof timing.inboundDelayMinutes === 'number'
        ? timing.inboundDelayMinutes > 0
          ? `+${timing.inboundDelayMinutes} min delay`
          : 'On time'
        : 'Delay unavailable';

  const marginText =
    typeof metrics.connectionMarginMinutes === 'number'
      ? metrics.connectionMarginMinutes > 0
        ? `+${metrics.connectionMarginMinutes} min`
        : `${metrics.connectionMarginMinutes} min`
      : 'Unavailable';

  const scaleMax = hasWindow
    ? Math.max(metrics.availableTransferMinutes, metrics.transferBufferMinutes, 35)
    : 40;
  const availablePct = hasWindow
    ? Math.max(8, Math.min(100, Math.round((metrics.availableTransferMinutes / scaleMax) * 100)))
    : 0;
  const bufferPct = hasWindow
    ? Math.max(8, Math.min(100, Math.round((metrics.transferBufferMinutes / scaleMax) * 100)))
    : 50;

  return (
    <section className="timeline-panel" aria-label="Signature journey timeline">
      <div className="timeline-panel-header">
        <div>
          <h3>Journey Connection Timeline</h3>
          <p className="timeline-subtitle">
            Inbound arrival to onward departure at {journey.station}
          </p>
        </div>
        <span className={`risk-pill risk-pill--${tone}`}>{riskStatus.label}</span>
      </div>

      <div className="rail-timeline">
        {/* Stage 1: First Train Departure */}
        <div className="rail-node">
          <div className="rail-marker" aria-hidden="true">
            <span className="rail-dot" />
          </div>
          <div className="rail-node-body">
            <span className="rail-stage-tag">1. First Train</span>
            <strong className="rail-node-title mono">Train {journey.firstTrain}</strong>
            <span className="rail-node-meta">
              Origin dep: <strong className="mono">{routeMeta.firstTrainOriginTime}</strong>
            </span>
            <span
              className={`delay-badge delay-badge--${
                isCancelled
                  ? 'crimson'
                  : typeof timing.inboundDelayMinutes === 'number'
                    ? timing.inboundDelayMinutes >= 20
                      ? 'crimson'
                      : timing.inboundDelayMinutes > 0
                        ? 'saffron'
                        : 'safe'
                    : 'unknown'
              } mono`}
            >
              {delayText}
            </span>
          </div>
        </div>

        {/* Connector */}
        <div className="rail-segment" aria-hidden="true">
          <span className="rail-segment-label mono">{delayText}</span>
          <div className={`rail-line rail-line--${tone}`} />
        </div>

        {/* Stage 2: Interchange Station */}
        <div className="rail-node">
          <div className="rail-marker rail-marker--interchange" aria-hidden="true">
            <span className="rail-dot" />
          </div>
          <div className="rail-node-body">
            <span className="rail-stage-tag">2. Interchange Arrival</span>
            <strong className="rail-node-title">{journey.station}</strong>
            <span className="rail-node-meta">
              Expected: <strong className="mono">{timing.expectedArrival || 'Unavailable'}</strong>
            </span>
            <span className="rail-sched-sub">
              Scheduled: <span className="mono">{timing.scheduledArrival || 'Unavailable'}</span>
            </span>
            <span className="platform-note">{routeMeta.inboundPlatformDisplay}</span>
          </div>
        </div>

        {/* Stage 3: Transfer Buffer */}
        <div className="rail-node">
          <div className="rail-marker" aria-hidden="true">
            <span className="rail-dot" />
          </div>
          <div className="rail-node-body rail-transfer-box">
            <div className="rail-transfer-top">
              <span className="rail-stage-tag">3. Transfer Buffer</span>
              <strong className={`margin-chip margin-chip--${tone} mono`}>
                Margin: {marginText}
              </strong>
            </div>

            {hasWindow ? (
              <div className="transfer-bars">
                <div className="transfer-bar-row">
                  <span>Available transfer</span>
                  <strong className="mono">{metrics.availableTransferMinutes} min</strong>
                </div>
                <div className="transfer-bar-track">
                  <div
                    className="transfer-bar-fill transfer-bar-fill--available"
                    style={{ width: `${availablePct}%` }}
                  />
                </div>

                <div className="transfer-bar-row">
                  <span>{journey.bufferMeta.label} buffer</span>
                  <strong className="mono">{metrics.transferBufferMinutes} min</strong>
                </div>
                <div className="transfer-bar-track">
                  <div
                    className={`transfer-bar-fill transfer-bar-fill--${tone}`}
                    style={{ width: `${bufferPct}%` }}
                  />
                </div>
              </div>
            ) : (
              <p className="transfer-unavailable">
                Available transfer unavailable. Selected buffer:{' '}
                <strong className="mono">{metrics.transferBufferMinutes} min</strong>.
              </p>
            )}
          </div>
        </div>

        {/* Stage 4: Connecting Train Departure */}
        <div className="rail-node rail-node--departure">
          <div className="rail-marker rail-marker--departure" aria-hidden="true">
            <span className="rail-dot" />
          </div>
          <div className="rail-node-body">
            <span className="rail-stage-tag">4. Connecting Train</span>
            <strong className="rail-node-title mono">Train {journey.secondTrain}</strong>
            <span className="rail-node-meta">
              Sched dep:{' '}
              <strong className="mono">
                {timing.connectingScheduledDeparture || 'Unavailable'}
                {timing.crossesMidnight ? ' (+1d)' : ''}
              </strong>
            </span>
            <span className="platform-note">{routeMeta.outboundPlatformDisplay}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
