const useCases = [
  {
    title: "AI freelancers",
    description:
      "Send clients a delivery report that proves what changed, what passed, what deployed, and what still needs approval.",
  },
  {
    title: "AI agencies",
    description:
      "Standardize proof across every contractor, agent run, and client account before invoices go out.",
  },
  {
    title: "Technical teams",
    description:
      "Audit AI-agent work before merge, production release, or vendor payment with one shared evidence layer.",
  },
];

export function UseCases() {
  return (
    <section className="section use-cases" aria-labelledby="use-cases-title">
      <div className="section-heading compact">
        <p className="eyebrow">Who pays</p>
        <h2 id="use-cases-title">Built for people who need trust after AI touches code.</h2>
      </div>
      <div className="use-case-grid">
        {useCases.map((item) => (
          <article className="use-case" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

