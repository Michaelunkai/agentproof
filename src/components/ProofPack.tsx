import type { ProofRun } from "../types/domain";

interface ProofPackProps {
  run: ProofRun;
}

export function ProofPack({ run }: ProofPackProps) {
  return (
    <section className="section proof-pack" id="proof-pack" aria-labelledby="proof-pack-title">
      <div className="report">
        <div className="report-header">
          <div>
            <p className="eyebrow">Client-ready artifact</p>
            <h2 id="proof-pack-title">A proof pack your buyer can actually understand.</h2>
          </div>
          <span className="report-badge">Ready to send</span>
        </div>

        <div className="report-grid">
          <article>
            <h3>Executive summary</h3>
            <p>{run.summary}</p>
          </article>
          <article>
            <h3>Completion evidence</h3>
            <ul className="clean-list">
              <li>GitHub change trail captured and linked.</li>
              <li>Production deployment URL verified.</li>
              <li>Regression checks summarized in plain English.</li>
              <li>Remaining human approval gate named explicitly.</li>
            </ul>
          </article>
          <article>
            <h3>Risk note</h3>
            <p>{run.reviewerNote}</p>
          </article>
          <article>
            <h3>Invoice confidence</h3>
            <p>
              AgentProof gives teams the proof trail needed to release payment, request a final
              human decision, or block the invoice with a concrete reason.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

