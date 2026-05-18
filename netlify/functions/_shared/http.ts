export interface JsonBody {
  ok: boolean;
  data?: unknown;
  error?: string;
  requestId: string;
}

export function requestId(): string {
  return crypto.randomUUID();
}

export function json(statusCode: number, body: JsonBody): Response {
  return new Response(JSON.stringify(body), {
    status: statusCode,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

export function methodNotAllowed(id: string): Response {
  return json(405, {
    ok: false,
    error: "Method not allowed for this endpoint.",
    requestId: id,
  });
}

export function validationError(id: string, message: string): Response {
  return json(400, {
    ok: false,
    error: message,
    requestId: id,
  });
}

