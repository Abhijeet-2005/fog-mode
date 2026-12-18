export function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a className="brand" href="#top" aria-label="Fog Mode home">
          <span className="brand-mark" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 8H14C17.3137 8 20 10.6863 20 14"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M4 16.5H11"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.65"
              />
              <circle cx="19.5" cy="16.5" r="2.75" fill="#E67E00" />
            </svg>
          </span>
          <span className="brand-wordmark">
            fog<span className="brand-wordmark-light">mode</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#top">Home</a>
          <a href="#planner">My Journey</a>
          <a href="#monitor">Monitor</a>
          <a href="#how-it-works">How It Works</a>
        </nav>

        <div className="nav-actions">
          <span
            className="freshness-chip freshness-chip--sample"
            title="Displaying local simulated data — live railway feed not connected"
          >
            <span className="freshness-chip-dot" aria-hidden="true" />
            <span>SAMPLE / SIMULATED</span>
          </span>
          <a className="nav-cta" href="#planner">
            Check Connection
          </a>
        </div>
      </div>
    </header>
  );
}
