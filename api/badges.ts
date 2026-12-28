// Open to everyone: whether claims can be sent, and sending one. Reading them is in claims.ts.
import { randomUUID } from 'node:crypto';
import { loadClubs } from '../server/data.js';
import { handle, HttpError, json, readJson, text } from '../server/http.js';
import { getStore, StoreNotConfigured } from '../server/store.js';
import { MAX_NAME, MAX_ROLE, REGIONAL_BOARD, type Claim } from '../shared/badges.js';
import { todayInSriLanka } from '../shared/leaderboard.js';

// Members of one club may share an internet address, so this leaves room for a whole meeting.
const MAX_PER_HOUR = 40;
const MAX_WAITING = 1000;

/** One line, without repeated spaces. */
const line = (value: unknown, label: string, max: number) =>
  text(typeof value === 'string' ? value.replace(/[\s\p{Cc}]+/gu, ' ') : value, label, max);

export const GET = handle(async () => {
  try {
    getStore();
    return json({ open: true });
  } catch (error) {
    if (error instanceof StoreNotConfigured) return json({ open: false });
    throw error;
  }
});

export const POST = handle(async (request) => {
  const body = await readJson(request);
  const name = line(body.name, 'Full name', MAX_NAME);
  const clubId = text(body.clubId, 'Youth club');
  if (clubId !== REGIONAL_BOARD && !(await loadClubs()).some((c) => c.id === clubId)) {
    throw new HttpError(400, 'That club does not exist.');
  }
  const role = line(body.role, 'Role', MAX_ROLE);
  const email = text(body.email, 'Email', 254).toLowerCase();
  if (!/^[^\s@,;:<>"?&]+@[^\s@,;:<>"?&]+\.[^\s@,;:<>"?&]+$/.test(email)) {
    throw new HttpError(400, 'Check the email address.');
  }
  if (body.consent !== true) throw new HttpError(400, 'Please tick the box to agree.');

  const store = getStore();
  const address = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  if ((await store.increment(`claim:${address}`, 60 * 60)) > MAX_PER_HOUR) {
    throw new HttpError(429, 'Too many claims were sent. Please try again in an hour.');
  }
  const waiting = Object.values(await store.all<Claim>('claims')).filter((c) => c.status === 'pending');
  const same = (c: Claim) =>
    c.email === email && c.clubId === clubId && c.role === role && c.name.toLowerCase() === name.toLowerCase();
  // Sent twice: the first one is already in the list.
  if (waiting.some(same)) return json({ ok: true });
  if (waiting.length >= MAX_WAITING) throw new HttpError(503, 'The board has many claims to check. Please try again later.');

  const claim: Claim = { id: randomUUID(), name, clubId, role, email, date: todayInSriLanka(), status: 'pending' };
  await store.put('claims', claim.id, claim);
  return json({ ok: true }, { status: 201 });
});
