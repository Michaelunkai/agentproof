export function Footer() {
  return (
    <footer className="footer">
      <div>
        <a className="brand" href="#top" aria-label="AgentProof home">
          <span className="brand-mark">AP</span>
          <span>AgentProof</span>
        </a>
        <p>Proof-of-work for AI coding agents, built for paid delivery confidence.</p>
      </div>
      <div className="footer-links">
        <a href="#dashboard">Dashboard</a>
        <a href="#proof-pack">Proof pack</a>
        <a href="#pricing">Pricing</a>
        <a href="#waitlist">Paid beta</a>
      </div>
    </footer>
  );
}

