import { useState } from "react";
import { createCheckoutSession } from "../lib/api";
import type { PricingPlan } from "../types/domain";

const plans: Array<{
  id: PricingPlan;
  name: string;
  price: string;
  audience: string;
  features: string[];
  highlighted?: boolean;
}> = [
  {
    id: "solo",
    name: "Solo Operator",
    price: "$19/mo",
    audience: "For freelancers proving delivery to clients.",
    features: ["25 proof packs", "Deploy and GitHub evidence", "Client-ready PDF export path"],
  },
  {
    id: "agency",
    name: "AI Agency",
    price: "$49/mo",
    audience: "For teams shipping many AI-assisted projects.",
    features: ["150 proof packs", "Team risk dashboard", "Invoice confidence workflow"],
    highlighted: true,
  },
  {
    id: "team",
    name: "Team",
    price: "$149/mo",
    audience: "For internal AI-agent governance.",
    features: ["Unlimited proof reviews", "Audit events", "Priority onboarding"],
  },
];

export function Pricing() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("Stripe-ready checkout falls back to paid beta until billing keys are configured.");

  async function startCheckout(plan: PricingPlan) {
    if (!email) {
      setMessage("Enter your email first so we can reserve the right paid beta plan.");
      return;
    }

    const result = await createCheckoutSession(plan, email);
    if (result.ok && result.data?.url) {
      window.location.href = result.data.url;
      return;
    }

    setMessage(result.error ?? "Checkout is not configured yet. Join the paid beta waitlist below.");
    window.location.hash = "waitlist";
  }

  return (
    <section className="section pricing" id="pricing" aria-labelledby="pricing-title">
      <div className="section-heading">
        <p className="eyebrow">Pricing hypothesis</p>
        <h2 id="pricing-title">Charge for confidence, not another dashboard.</h2>
        <p>
          Start with a paid beta. Turn recurring proof packs into subscription revenue once Stripe
          keys are configured in Netlify.
        </p>
      </div>

      <label className="checkout-email">
        Email for checkout reservation
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@company.com"
        />
      </label>
      <p className="form-note" aria-live="polite">
        {message}
      </p>

      <div className="pricing-grid">
        {plans.map((plan) => (
          <article className={`price-card ${plan.highlighted ? "highlighted" : ""}`} key={plan.id}>
            <p className="plan-name">{plan.name}</p>
            <strong>{plan.price}</strong>
            <p>{plan.audience}</p>
            <ul className="clean-list">
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <button className="button primary full" type="button" onClick={() => void startCheckout(plan.id)}>
              Reserve {plan.name}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

