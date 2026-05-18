import type { ApiResult, ProofRun, PricingPlan, WaitlistPayload } from "../types/domain";

async function parseJson<T>(response: Response): Promise<ApiResult<T>> {
  const payload = (await response.json()) as ApiResult<T>;
  if (!response.ok || !payload.ok) {
    return {
      ok: false,
      error: payload.error ?? `Request failed with ${response.status}`,
      requestId: payload.requestId,
    };
  }
  return payload;
}

export async function submitWaitlist(payload: WaitlistPayload): Promise<ApiResult<{ id: string }>> {
  const response = await fetch("/api/waitlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return parseJson<{ id: string }>(response);
}

export async function fetchProofRuns(): Promise<ApiResult<ProofRun[]>> {
  const response = await fetch("/api/proof-runs");
  return parseJson<ProofRun[]>(response);
}

export async function createCheckoutSession(
  plan: PricingPlan,
  email: string,
): Promise<ApiResult<{ url: string }>> {
  const response = await fetch("/api/create-checkout-session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ plan, email }),
  });
  return parseJson<{ url: string }>(response);
}

