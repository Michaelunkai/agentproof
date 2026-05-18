import { demoProofRuns } from "../../src/data/demoProofRuns";
import { getSupabase } from "./_shared/db";
import { json, methodNotAllowed, requestId, validationError } from "./_shared/http";
import { proofRunSchema } from "./_shared/validation";

export default async function handler(request: Request): Promise<Response> {
  const id = requestId();
  const supabase = getSupabase();

  if (request.method === "GET") {
    if (!supabase) {
      return json(200, { ok: true, requestId: id, data: demoProofRuns });
    }

    const { data, error } = await supabase
      .from("proof_runs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(25);

    if (error) {
      return json(500, {
        ok: false,
        error: "Proof runs could not be loaded.",
        requestId: id,
      });
    }

    return json(200, { ok: true, requestId: id, data });
  }

  if (request.method === "POST") {
    const parsed = proofRunSchema.safeParse(await request.json().catch(() => ({})));
    if (!parsed.success) {
      return validationError(id, parsed.error.issues[0]?.message ?? "Invalid proof run request.");
    }

    if (!supabase) {
      return json(202, {
        ok: true,
        requestId: id,
        data: {
          id: `demo_${id}`,
          mode: "database-not-configured",
          ...parsed.data,
        },
      });
    }

    const { data, error } = await supabase
      .from("proof_runs")
      .insert({
        project_name: parsed.data.projectName,
        agent_name: parsed.data.agentName,
        status: parsed.data.status,
        proof_score: parsed.data.proofScore,
        github_url: parsed.data.githubUrl,
        deploy_url: parsed.data.deployUrl,
        summary: parsed.data.summary,
        risk_level: parsed.data.riskLevel,
      })
      .select("id")
      .single();

    if (error) {
      return json(500, {
        ok: false,
        error: "Proof run could not be saved.",
        requestId: id,
      });
    }

    return json(201, { ok: true, requestId: id, data });
  }

  return methodNotAllowed(id);
}

