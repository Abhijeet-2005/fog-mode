export function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Compare real transfer windows',
      body: 'Fog Mode measures the gap between expected arrival and onward scheduled departure—including midnight rollover across overnight junctions.',
    },
    {
      num: '02',
      title: 'Personalize your walking buffer',
      body: 'Select Quick (10 min), Normal (20 min), or Slow (30 min), and stress-test +5, +10, or +15 minutes of extra delay in Connection Intelligence.',
    },
    {
      num: '03',
      title: 'Honest status, never fake LIVE data',
      body: 'Non-overlapping thresholds separate Safe, At Risk, Critical, Likely Missed, and Unknown, while keeping simulated previews clearly separated from live feeds.',
    },
  ];

  return (
    <section className="section-block" id="how-it-works">
      <div className="how-panel">
        <div className="how-header">
          <h2>How Fog Mode works</h2>
          <p>
            Built for passengers who want one honest answer before stepping onto a crowded
            interchange platform.
          </p>
        </div>

        <div className="how-grid">
          {steps.map((step) => (
            <article key={step.num} className="how-item">
              <span className="how-num mono">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>

        <div className="integration-strip">
          <span className="integration-badge mono">ARCHITECTURE READY</span>
          <p>
            Currently running in <strong>SAMPLE / SIMULATED</strong> preview mode. Its service
            layer (<code>src/services/connectionApi.js</code>) is ready for a Python + AWS
            backend, which will enable verified <code>LIVE</code> polling and persistent alert
            cooldowns.
          </p>
        </div>
      </div>
    </section>
  );
}
