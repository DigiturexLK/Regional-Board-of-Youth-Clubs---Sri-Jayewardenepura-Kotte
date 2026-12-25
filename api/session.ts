import { checkPassword, clearedCookie, isBoardMember, sessionCookie } from '../server/auth.js';
import { handle, HttpError, json, readJson } from '../server/http.js';
import { getStore } from '../server/store.js';

const MAX_ATTEMPTS = 10;
const WINDOW_SECONDS = 15 * 60;

export const GET = handle(async (request) => json({ loggedIn: isBoardMember(request) }));

export const POST = handle(async (request) => {
  const { password } = await readJson(request);
  const address = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  const attempts = await getStore().increment(`login:${address}`, WINDOW_SECONDS);
  if (attempts > MAX_ATTEMPTS) {
    throw new HttpError(429, 'Too many attempts. Please wait 15 minutes and try again.');
  }
  if (typeof password !== 'string' || !checkPassword(password)) {
    throw new HttpError(401, 'That password is not correct.');
  }
  return json({ loggedIn: true }, { headers: { 'Set-Cookie': sessionCookie(request) } });
});

export const DELETE = handle(async (request) =>
  json({ loggedIn: false }, { headers: { 'Set-Cookie': clearedCookie(request) } })
);
