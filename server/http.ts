import { StoreNotConfigured } from './store.js';

export class HttpError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

export function json(data: unknown, init: ResponseInit = {}): Response {
  const headers = new Headers(init.headers);
  if (!headers.has('Cache-Control')) headers.set('Cache-Control', 'no-store');
  return Response.json(data, { ...init, headers });
}

type Handler = (request: Request) => Promise<Response>;

/** Turns thrown errors into JSON responses without leaking internals. */
export function handle(handler: Handler): Handler {
  return async (request) => {
    try {
      return await handler(request);
    } catch (error) {
      if (error instanceof HttpError) return json({ error: error.message }, { status: error.status });
      if (error instanceof StoreNotConfigured) {
        return json({ error: 'The database is not connected yet.' }, { status: 503 });
      }
      console.error(error);
      return json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
    }
  };
}

export async function readJson(request: Request): Promise<Record<string, unknown>> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    throw new HttpError(400, 'The request is not valid JSON.');
  }
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    throw new HttpError(400, 'The request must be a JSON object.');
  }
  return body as Record<string, unknown>;
}

export function text(value: unknown, label: string, max = 120): string {
  const trimmed = typeof value === 'string' ? value.trim() : '';
  if (!trimmed) throw new HttpError(400, `${label} is required.`);
  if (trimmed.length > max) throw new HttpError(400, `${label} must be ${max} characters or fewer.`);
  return trimmed;
}

/** The id in the query string, for example /api/events?id=... */
export function idParam(request: Request): string {
  const id = new URL(request.url).searchParams.get('id');
  if (!id) throw new HttpError(400, 'An id is required.');
  return id;
}
