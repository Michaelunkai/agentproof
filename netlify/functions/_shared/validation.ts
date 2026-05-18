import { z } from "zod";

export const waitlistSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.email().max(180),
  role: z.string().trim().min(2).max(120),
  teamSize: z.string().trim().min(1).max(80),
  message: z.string().trim().max(1000).default(""),
  website: z.string().trim().max(0).optional(),
});

export const proofRunSchema = z.object({
  projectName: z.string().trim().min(2).max(160),
  agentName: z.string().trim().min(2).max(160),
  status: z.enum(["Verified", "Deployed", "Needs Review", "Blocked"]),
  proofScore: z.number().int().min(0).max(100),
  githubUrl: z.url(),
  deployUrl: z.url(),
  summary: z.string().trim().min(10).max(1200),
  riskLevel: z.enum(["low", "medium", "high"]),
  nextGate: z.string().trim().min(2).max(300),
  reviewerNote: z.string().trim().min(2).max(600),
});

export const checkoutSchema = z.object({
  plan: z.enum(["solo", "agency", "team"]),
  email: z.email().max(180),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;
export type ProofRunInput = z.infer<typeof proofRunSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;

