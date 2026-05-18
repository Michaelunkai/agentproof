import { databaseConfigured } from "./_shared/db";
import { json, requestId } from "./_shared/http";

export default async function handler(): Promise<Response> {
  const id = requestId();

  return json(200, {
    ok: true,
    requestId: id,
    data: {
      app: "AgentProof",
      version: "0.1.0",
      timestamp: new Date().toISOString(),
      services: {
        database: databaseConfigured(),
        stripe: Boolean(process.env.STRIPE_SECRET_KEY),
        appBaseUrl: Boolean(process.env.APP_BASE_URL),
      },
    },
  });
}

