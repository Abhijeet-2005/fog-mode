import heroRailImage from '../assets/indian-rail-hero.jpg';

export function HeroSection({ onQuickStart }) {
  return (
    <section className="hero-section" id="top">
      <div className="hero-inner">
        <div className="hero-copy">
          <span className="hero-eyebrow">Indian Railways Connection Monitor</span>
          <h1>Never miss your connecting train.</h1>
          <p className="hero-lead">
            Track arrival delays, verify whether your walking buffer holds, and see backup
            departures at a glance—built for foggy corridors and tight railway junctions.
          </p>

          <div className="hero-actions">
            <a className="hero-btn-primary" href="#planner">
              Check my connection
              <span aria-hidden="true">→</span>
            </a>
            <button
              type="button"
              className="hero-btn-secondary"
              onClick={() => onQuickStart('critical')}
            >
              View sample monitor
            </button>
          </div>
        </div>

        <div className="hero-media">
          <img
            src={heroRailImage}
            alt="Indian Railways express train arriving at a misty morning junction platform"
          />
          <div className="hero-media-caption">
            <span>Sample Preview Environment</span>
            <strong>Arrival delay &amp; transfer margin analysis</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
