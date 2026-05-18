export type ProofStatus = "Verified" | "Deployed" | "Needs Review" | "Blocked";
export type CheckStatus = "passed" | "warning" | "failed";
export type RiskLevel = "low" | "medium" | "high";
export type PricingPlan = "solo" | "agency" | "team";

export interface ProofCheck {
  id: string;
  label: string;
  status: CheckStatus;
  details: string;
}

export interface ProofRun {
  id: string;
  projectName: string;
  agentName: string;
  status: ProofStatus;
  proofScore: number;
  githubUrl: string;
  deployUrl: string;
  summary: string;
  riskLevel: RiskLevel;
  nextGate: string;
  reviewerNote: string;
  checks: ProofCheck[];
  createdAt: string;
}

export interface WaitlistPayload {
  name: string;
  email: string;
  role: string;
  teamSize: string;
  message: string;
  website?: string;
}

export interface ApiResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
  requestId?: string;
}

