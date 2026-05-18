import { proofMetrics } from "../data/demoProofRuns";
import type { CheckStatus, ProofRun, RiskLevel } from "../types/domain";

interface ProofDashboardProps {
  runs: ProofRun[];
}

const riskLabel: Record<RiskLevel, string> = {
  low: "Low risk",
  medium: "Medium risk",
  high: "High risk",
};

const checkGlyph: Record<CheckStatus, string> = {
  passed: "PASS",
  warning: "WATCH",
  failed: "BLOCK",
};

export function ProofDashboard({ runs }: ProofDashboardProps) {
  return (
    <section className="section dashboard-section" id="dashboard" aria-labelledby="dashboard-title">
      <div className="section-heading">
        <p className="eyebrow">Live product demo</p>
        <h2 id="dashboard-title">A dashboard that proves what actually shipped.</h2>
        <p>
          AgentProof tracks the evidence that matters when AI agents touch production work:
          deployments, checks, review notes, risks, and final client approval gates.
        </p>
      </div>

      <div className="metric-grid">
        <Metric label="Average proof score" value={`${proofMetrics.averageScore}%`} />
        <Metric label="Verified runs" value={String(proofMetrics.verifiedRuns)} />
        <Metric label="Deploys tracked" value={String(proofMetrics.deploysTracked)} />
        <Metric label="Open gates" value={String(proofMetrics.unresolvedGates)} />
      </div>

      <div className="dashboard-shell">
        <div className="dashboard-toolbar">
          <div>
            <span className="window-dot" />
            <span className="window-dot amber" />
            <span className="window-dot green" />
          </div>
          <strong>AgentProof Operations Console</strong>
          <span className="synced">Synced 2 minutes ago</span>
        </div>

        <div className="run-list">
          {runs.map((run) => (
            <article className={`run-card risk-${run.riskLevel}`} key={run.id}>
              <div className="run-main">
                <div>
                  <p className="status-pill">{run.status}</p>
                  <h3>{run.projectName}</h3>
                  <p>{run.summary}</p>
                </div>
                <div className="run-score">{run.proofScore}%</div>
              </div>

              <div className="run-links">
                <a href={run.githubUrl}>GitHub evidence</a>
                <a href={run.deployUrl}>Deploy URL</a>
                <span>{riskLabel[run.riskLevel]}</span>
              </div>

              <div className="checks">
                {run.checks.map((check) => (
                  <div className={`check check-${check.status}`} key={check.id}>
                    <strong>{checkGlyph[check.status]}</strong>
                    <span>{check.label}</span>
                    <small>{check.details}</small>
                  </div>
                ))}
              </div>

              <footer className="run-footer">
                <span>Reviewer: {run.reviewerNote}</span>
                <span>Gate: {run.nextGate}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="metric">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

