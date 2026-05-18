import { describe, expect, it } from "vitest";
import { checkoutSchema, waitlistSchema } from "../netlify/functions/_shared/validation";

describe("API validation", () => {
  it("accepts a complete waitlist lead", () => {
    const result = waitlistSchema.safeParse({
      name: "Micha",
      email: "micha@example.com",
      role: "Agency founder",
      teamSize: "2-10",
      message: "I need client proof packs.",
      website: "",
    });

    expect(result.success).toBe(true);
  });

  it("rejects an invalid checkout email", () => {
    const result = checkoutSchema.safeParse({
      plan: "agency",
      email: "not-an-email",
    });

    expect(result.success).toBe(false);
  });
});

