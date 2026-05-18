import { getSupabase } from "./_shared/db";
import { json, methodNotAllowed, requestId, validationError } from "./_shared/http";
import { waitlistSchema } from "./_shared/validation";

export default async function handler(request: Request): Promise<Response> {
  const id = requestId();

  if (request.method !== "POST") {
    return methodNotAllowed(id);
  }

  const parsed = waitlistSchema.safeParse(await request.json().catch(() => ({})));
  if (!parsed.success) {
    return validationError(id, parsed.error.issues[0]?.message ?? "Invalid waitlist request.");
  }

  if (parsed.data.website) {
    return json(200, { ok: true, requestId: id, data: { id: "spam-filtered" } });
  }

  const supabase = getSupabase();
  if (!supabase) {
    return json(200, {
      ok: true,
      requestId: id,
      data: { id: `local_${id}` },
    });
  }

  const { data, error } = await supabase
    .from("waitlist_leads")
    .insert({
      name: parsed.data.name,
      email: parsed.data.email,
      role: parsed.data.role,
      team_size: parsed.data.teamSize,
      message: parsed.data.message,
      source: "agentproof-site",
    })
    .select("id")
    .single();

  if (error) {
    return json(500, {
      ok: false,
      error: "Waitlist lead could not be saved. Please try again.",
      requestId: id,
    });
  }

  return json(200, {
    ok: true,
    requestId: id,
    data,
  });
}

