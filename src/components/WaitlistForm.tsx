import { FormEvent, useState } from "react";
import { submitWaitlist } from "../lib/api";
import type { WaitlistPayload } from "../types/domain";

const initialState: WaitlistPayload = {
  name: "",
  email: "",
  role: "",
  teamSize: "Solo",
  message: "",
  website: "",
};

export function WaitlistForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("Tell us how you sell or review AI-assisted work.");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    const result = await submitWaitlist(form);

    if (result.ok) {
      setStatus("success");
      setMessage("You are on the AgentProof paid beta list. We will follow up with onboarding.");
      setForm(initialState);
      return;
    }

    setStatus("error");
    setMessage(result.error ?? "The waitlist request failed. Please retry.");
  }

  return (
    <section className="section waitlist" id="waitlist" aria-labelledby="waitlist-title">
      <div className="waitlist-card">
        <div>
          <p className="eyebrow">Paid beta</p>
          <h2 id="waitlist-title">Get early access before your next AI-assisted delivery.</h2>
          <p>
            We are looking for operators who already ship with AI agents and need a stronger proof
            layer before they invoice, merge, or deploy.
          </p>
        </div>

        <form
          className="lead-form"
          name="agentproof-waitlist"
          method="POST"
          data-netlify="true"
          netlify-honeypot="website"
          onSubmit={(event) => void onSubmit(event)}
        >
          <input type="hidden" name="form-name" value="agentproof-waitlist" />
          <label className="hidden-field">
            Do not fill this out
            <input
              name="website"
              value={form.website}
              onChange={(event) => setForm({ ...form, website: event.target.value })}
              tabIndex={-1}
              autoComplete="off"
            />
          </label>
          <label>
            Name
            <input
              name="name"
              required
              minLength={2}
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
            />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              required
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
            />
          </label>
          <label>
            Role
            <input
              name="role"
              required
              value={form.role}
              placeholder="Freelancer, agency founder, team lead"
              onChange={(event) => setForm({ ...form, role: event.target.value })}
            />
          </label>
          <label>
            Team size
            <select
              name="teamSize"
              value={form.teamSize}
              onChange={(event) => setForm({ ...form, teamSize: event.target.value })}
            >
              <option>Solo</option>
              <option>2-10</option>
              <option>11-50</option>
              <option>50+</option>
            </select>
          </label>
          <label>
            What proof do you need?
            <textarea
              name="message"
              rows={4}
              value={form.message}
              onChange={(event) => setForm({ ...form, message: event.target.value })}
            />
          </label>
          <button className="button primary full" type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Joining..." : "Join paid beta"}
          </button>
          <p className={`form-note ${status}`} aria-live="polite">
            {message}
          </p>
        </form>
      </div>
    </section>
  );
}

