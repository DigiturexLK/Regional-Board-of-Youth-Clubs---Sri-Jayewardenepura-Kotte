import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { HttpError } from './http.js';

const COOKIE = 'board_session';
const SESSION_SECONDS = 8 * 60 * 60;
const MIN_PASSWORD_LENGTH = 12;

function boardPassword(): string {
  const password = process.env.ADMIN_PASSWORD ?? '';
  if (password.length < MIN_PASSWORD_LENGTH) {
    throw new HttpError(503, 'Board login is not set up yet.');
  }
  return password;
}

const digest = (value: string) => createHash('sha256').update(value).digest();
const sameValue = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

// Signed with the password, so changing it ends every open session.
const sign = (expires: string) =>
  createHmac('sha256', boardPassword()).update(`session:${expires}`).digest('hex');

export function checkPassword(attempt: string): boolean {
  return sameValue(attempt, boardPassword());
}

function cookie(request: Request, value: string, maxAge: number): string {
  const secure = new URL(request.url).protocol === 'https:' || process.env.VERCEL ? '; Secure' : '';
  return `${COOKIE}=${value}; Path=/api; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`;
}

export function sessionCookie(request: Request): string {
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  return cookie(request, `${expires}.${sign(expires)}`, SESSION_SECONDS);
}

export const clearedCookie = (request: Request) => cookie(request, '', 0);

export function isBoardMember(request: Request): boolean {
  const value = (request.headers.get('cookie') ?? '')
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${COOKIE}=`))
    ?.slice(COOKIE.length + 1);
  if (!value) return false;
  const [expires, signature] = value.split('.');
  if (!expires || !signature || !(Number(expires) > Date.now())) return false;
  return sameValue(signature, sign(expires));
}

export function requireBoardMember(request: Request): void {
  if (!isBoardMember(request)) throw new HttpError(401, 'Please log in as a board member.');
}
