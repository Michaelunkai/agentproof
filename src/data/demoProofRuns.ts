import type { ProofRun } from "../types/domain";

export const demoProofRuns: ProofRun[] = [
  {
    id: "run_agentproof_001",
    projectName: "Client Portal AI Repair",
    agentName: "Codex production worker",
    status: "Verified",
    proofScore: 96,
    githubUrl: "https://github.com/example/client-portal/pull/42",
    deployUrl: "https://client-portal-proof.netlify.app",
    summary:
      "Checkout bug repaired, regression suite passed, production deployment verified, and client proof pack generated.",
    riskLevel: "low",
    nextGate: "Client approval before invoice release",
    reviewerNote:
      "No critical findings. Remaining risk is limited to a payment-provider sandbox edge case documented in the report.",
    createdAt: "2026-05-18T15:45:00.000Z",
    checks: [
      {
        id: "check_tests",
        label: "Regression tests",
        status: "passed",
        details: "42 tests passed, including checkout retry and invoice webhook coverage.",
      },
      {
        id: "check_deploy",
        label: "Netlify production deploy",
        status: "passed",
        details: "Production URL returned HTTP 200 and loaded the repaired route.",
      },
      {
        id: "check_review",
        label: "Reviewer sweep",
        status: "warning",
        details: "One sandbox-only billing caveat remains visible to the client.",
      },
    ],
  },
  {
    id: "run_agentproof_002",
    projectName: "Founder CRM Launch",
    agentName: "Claude + Codex pair",
    status: "Needs Review",
    proofScore: 82,
    githubUrl: "https://github.com/example/founder-crm/commit/9bd21c1",
    deployUrl: "https://founder-crm-staging.netlify.app",
    summary:
      "Lead capture, dashboard filters, and pricing copy shipped to staging with a human copy review gate.",
    riskLevel: "medium",
    nextGate: "Founder must approve final pricing language before launch",
    reviewerNote:
      "Implementation is stable. Conversion copy changed materially and should be approved by the business owner.",
    createdAt: "2026-05-17T19:10:00.000Z",
    checks: [
      {
        id: "check_build",
        label: "Build",
        status: "passed",
        details: "TypeScript and Vite production build completed.",
      },
      {
        id: "check_copy",
        label: "Business copy",
        status: "warning",
        details: "Pricing and guarantee language need owner approval.",
      },
      {
        id: "check_accessibility",
        label: "Accessibility",
        status: "passed",
        details: "Keyboard focus, labels, and contrast passed smoke inspection.",
      },
    ],
  },
  {
    id: "run_agentproof_003",
    projectName: "Agency Analytics Refactor",
    agentName: "Multi-agent sprint",
    status: "Blocked",
    proofScore: 61,
    githubUrl: "https://github.com/example/agency-analytics/pull/108",
    deployUrl: "https://agency-analytics-preview.netlify.app",
    summary:
      "Refactor compiled locally but production deploy is blocked by a missing analytics provider token.",
    riskLevel: "high",
    nextGate: "Set ANALYTICS_WRITE_KEY in Netlify before production deploy",
    reviewerNote:
      "Do not bill as complete. The proof pack clearly names the missing user-owned credential.",
    createdAt: "2026-05-16T12:20:00.000Z",
    checks: [
      {
        id: "check_local",
        label: "Local app",
        status: "passed",
        details: "Dashboard refactor works locally and preview route renders.",
      },
      {
        id: "check_secret",
        label: "Production secret",
        status: "failed",
        details: "Analytics provider token is absent from Netlify runtime env.",
      },
      {
        id: "check_handoff",
        label: "Client handoff",
        status: "warning",
        details: "Handoff is generated but marked blocked until credential is added.",
      },
    ],
  },
];

export const proofMetrics = {
  verifiedRuns: demoProofRuns.filter((run) => run.status === "Verified").length,
  averageScore: Math.round(
    demoProofRuns.reduce((total, run) => total + run.proofScore, 0) / demoProofRuns.length,
  ),
  deploysTracked: demoProofRuns.filter((run) => run.deployUrl).length,
  unresolvedGates: demoProofRuns.filter((run) => run.status !== "Verified").length,
};

