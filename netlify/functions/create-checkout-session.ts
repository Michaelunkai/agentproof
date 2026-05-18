import Stripe from "stripe";
import { getSupabase } from "./_shared/db";
import { json, methodNotAllowed, requestId, validationError } from "./_shared/http";
import { checkoutSchema, type CheckoutInput } from "./_shared/validation";

const priceEnvByPlan: Record<CheckoutInput["plan"], string> = {
  solo: "STRIPE_PRICE_SOLO",
  agency: "STRIPE_PRICE_AGENCY",
  team: "STRIPE_PRICE_TEAM",
};

export default async function handler(request: Request): Promise<Response> {
  const id = requestId();

  if (request.method !== "POST") {
    return methodNotAllowed(id);
  }

  const parsed = checkoutSchema.safeParse(await request.json().catch(() => ({})));
  if (!parsed.success) {
    return validationError(id, parsed.error.issues[0]?.message ?? "Invalid checkout request.");
  }

  const stripeSecret = process.env.STRIPE_SECRET_KEY;
  const priceId = process.env[priceEnvByPlan[parsed.data.plan]];

  if (!stripeSecret || !priceId) {
    await recordBillingIntent(parsed.data, "waitlist_fallback", null);
    return json(501, {
      ok: false,
      error:
        "Stripe checkout is not configured yet. Join the paid beta waitlist and we will contact you.",
      requestId: id,
    });
  }

  const appBaseUrl = process.env.APP_BASE_URL ?? new URL(request.url).origin;
  const stripe = new Stripe(stripeSecret);
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer_email: parsed.data.email,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${appBaseUrl}/?checkout=success`,
    cancel_url: `${appBaseUrl}/?checkout=cancelled`,
    metadata: {
      app: "AgentProof",
      plan: parsed.data.plan,
    },
  });

  await recordBillingIntent(parsed.data, "checkout_created", session.id);

  return json(200, {
    ok: true,
    requestId: id,
    data: { url: session.url },
  });
}

async function recordBillingIntent(
  input: CheckoutInput,
  status: string,
  stripeSessionId: string | null,
): Promise<void> {
  const supabase = getSupabase();
  if (!supabase) {
    return;
  }

  await supabase.from("billing_intents").insert({
    email: input.email,
    plan: input.plan,
    status,
    stripe_session_id: stripeSessionId,
  });
}

