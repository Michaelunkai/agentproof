import type { ProofRun } from "../types/domain";

interface HeroProps {
  featuredRun: ProofRun;
}

export function Hero({ featuredRun }: HeroProps) {
  return (
    <header className="hero">
      <nav className="nav" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="AgentProof home">
          <span className="brand-mark">AP</span>
          <span>AgentProof</span>
        </a>
        <div className="nav-links">
          <a href="#dashboard">Dashboard</a>
          <a href="#proof-pack">Proof pack</a>
          <a href="#pricing">Pricing</a>
          <a className="nav-cta" href="#waitlist">
            Join paid beta
          </a>
        </div>
      </nav>

      <section className="hero-grid" id="top">
        <div className="hero-copy reveal">
          <p className="eyebrow">Proof-of-work for AI coding agents</p>
          <h1>Turn every AI coding session into a client-ready proof pack.</h1>
          <p className="hero-lede">
            AgentProof packages GitHub commits, Netlify deploys, test evidence, risk notes, and
            unresolved approval gates into one polished report your client can trust before they pay.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#waitlist">
              Join paid beta
            </a>
            <a className="button secondary" href="#proof-pack">
              View sample proof pack
            </a>
          </div>
          <div className="trust-strip" aria-label="Product trust signals">
            <span>GitHub proof</span>
            <span>Netlify deploys</span>
            <span>Test gates</span>
            <span>Client reports</span>
          </div>
        </div>

        <aside className="hero-card reveal delay-1" aria-label="Featured proof run">
          <div className="proof-stamp">Verified</div>
          <div className="score-ring" aria-label={`${featuredRun.proofScore}% proof score`}>
            <span>{featuredRun.proofScore}</span>
            <small>proof score</small>
          </div>
          <h2>{featuredRun.projectName}</h2>
          <p>{featuredRun.summary}</p>
          <dl className="evidence-list">
            <div>
              <dt>Agent</dt>
              <dd>{featuredRun.agentName}</dd>
            </div>
            <div>
              <dt>Deploy</dt>
              <dd>{featuredRun.deployUrl.replace("https://", "")}</dd>
            </div>
            <div>
              <dt>Next gate</dt>
              <dd>{featuredRun.nextGate}</dd>
            </div>
          </dl>
        </aside>
      </section>
    </header>
  );
}

