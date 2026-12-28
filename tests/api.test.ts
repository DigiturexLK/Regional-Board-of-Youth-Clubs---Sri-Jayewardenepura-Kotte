import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, expect, it, vi } from 'vitest';
import * as badges from '../api/badges';
import * as claims from '../api/claims';
import * as clubs from '../api/clubs';
import * as events from '../api/events';
import * as leaderboard from '../api/leaderboard';
import * as picture from '../api/picture';
import * as posts from '../api/posts';
import * as session from '../api/session';
import { redisStore } from '../server/store';

const PASSWORD = 'test-password-for-vitest';
let dir: string;
let cookie = '';

beforeAll(async () => {
  dir = await mkdtemp(path.join(os.tmpdir(), 'youthclubs-'));
  vi.stubEnv('LOCAL_DATA_FILE', path.join(dir, 'store.json'));
  vi.stubEnv('ADMIN_PASSWORD', PASSWORD);
  for (const name of ['VERCEL', 'KV_REST_API_URL', 'UPSTASH_REDIS_REST_URL']) vi.stubEnv(name, undefined);
});
afterAll(() => rm(dir, { recursive: true, force: true }));

const request = (url: string, method = 'GET', body?: unknown, headers: Record<string, string> = {}) =>
  new Request(`http://localhost/api/${url}`, {
    method,
    headers: { cookie, ...headers },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
const newEvent = { title: 'Clean-up', reason: 'Cleaned the lake side', date: '2027-02-10', category: 'Social', clubIds: ['club-01'] };

it('refuses changes and the event list without a login', async () => {
  expect((await events.GET(request('events'))).status).toBe(401);
  expect((await events.POST(request('events', 'POST', newEvent))).status).toBe(401);
  expect((await events.DELETE(request('events?id=x', 'DELETE'))).status).toBe(401);
  expect((await clubs.PATCH(request('clubs?id=club-07', 'PATCH', { name: 'X', location: 'Y' }))).status).toBe(401);
});

it('rejects a wrong password and a forged session', async () => {
  expect((await session.POST(request('session', 'POST', { password: 'password' }))).status).toBe(401);
  const forged = { cookie: `board_session=${Date.now() + 1e6}.${'0'.repeat(64)}` };
  expect((await events.GET(request('events', 'GET', undefined, forged))).status).toBe(401);
});

it('logs in with the right password', async () => {
  const response = await session.POST(request('session', 'POST', { password: PASSWORD }));
  const header = response.headers.get('set-cookie') ?? '';
  expect(header).toContain('HttpOnly');
  expect(header).toContain('SameSite=Strict');
  cookie = header.split(';')[0];
  expect(await (await session.GET(request('session'))).json()).toEqual({ loggedIn: true });
  const [, expires, signature] = /=(\d+)\.(\w+)/.exec(cookie)!;
  const extended = { cookie: `board_session=${Number(expires) + 1000}.${signature}` };
  expect(await (await session.GET(request('session', 'GET', undefined, extended))).json()).toEqual({ loggedIn: false });
});

it('records, rejects and deletes events', async () => {
  const count = async () => ((await (await events.GET(request('events'))).json()) as unknown[]).length;
  const before = await count();
  const created = await events.POST(request('events', 'POST', newEvent));
  expect(created.status).toBe(201);
  expect((await events.POST(request('events', 'POST', newEvent))).status).toBe(409);
  for (const bad of [
    { title: ' ' },
    { reason: ' ' },
    { reason: undefined },
    { date: '2027-02-30' },
    { category: 'Party' },
    { clubIds: [] },
    { clubIds: ['nope'] },
    { participantIds: ['nope'] },
    { participantIds: ['club-01'] },
    { memberCounts: { 'club-02': 3 } },
    { clubIds: [], memberCounts: { nope: 3 } },
    { clubIds: [], memberCounts: { 'club-02': 1.5 } },
    { clubIds: [], memberCounts: { 'club-02': -1 } },
    { clubIds: [], memberCounts: { 'club-02': '3' } },
  ]) {
    expect((await events.POST(request('events', 'POST', { ...newEvent, title: 'Other', ...bad }))).status).toBe(400);
  }
  const { id } = (await created.json()) as { id: string };
  expect(await count()).toBe(before + 1);
  await events.DELETE(request(`events?id=${id}`, 'DELETE'));
  expect(await count()).toBe(before);

  const program = await events.POST(
    request('events', 'POST', { ...newEvent, clubIds: [], memberCounts: { 'club-05': 3 } })
  );
  expect(program.status).toBe(201);
  const saved = (await program.json()) as { id: string; memberCounts: unknown };
  expect(saved.memberCounts).toEqual({ 'club-05': 3 });
  await events.DELETE(request(`events?id=${saved.id}`, 'DELETE'));
});

it('posts and deletes work on the Blogs page, only for the board', async () => {
  const list = async () => (await (await posts.GET(request('posts'))).json()) as { id: string; title: string }[];
  const poem = { title: 'Rain', type: 'Poem', author: 'A member', clubId: 'club-05', text: 'Rain on tin' };
  const post = (body: unknown, headers = {}) => posts.POST(request('posts', 'POST', body, headers));
  expect((await post(poem, { cookie: '' })).status).toBe(401);
  expect((await posts.DELETE(request('posts?id=sample-poem', 'DELETE', undefined, { cookie: '' }))).status).toBe(401);
  for (const bad of [
    { type: 'Film' },
    { author: '' },
    { clubId: 'nope' },
    { text: '' },
    { link: 'javascript:alert(1)' },
    { link: 'http://example.com' },
    { type: 'Art' },
    { type: 'Song', text: '' },
    { picture: Buffer.from('<svg onload="alert(1)">').toString('base64') },
    { picture: `/9j/${'A'.repeat(800_000)}` },
  ]) {
    expect((await post({ ...poem, ...bad })).status).toBe(400);
  }

  const jpeg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 1, 2]);
  const created = await post({ ...poem, type: 'Art', picture: jpeg.toString('base64') });
  expect(created.status).toBe(201);
  const { id } = (await created.json()) as { id: string };
  expect((await list())[0].title).toBe('Rain');
  const image = await picture.GET(request(`picture?id=${id}`, 'GET', undefined, { cookie: '' }));
  expect(image.headers.get('content-type')).toBe('image/jpeg');
  expect(Buffer.from(await image.arrayBuffer())).toEqual(jpeg);

  await posts.DELETE(request(`posts?id=${id}`, 'DELETE'));
  expect((await picture.GET(request(`picture?id=${id}`))).status).toBe(404);
  await posts.DELETE(request('posts?id=sample-poem', 'DELETE'));
  expect((await list()).map((p) => p.id)).toEqual(['sample-blog', 'sample-art', 'sample-song']);
});

it('takes badge claims from anyone, and shows them only to the board', async () => {
  const visitor = { cookie: '', 'x-forwarded-for': '192.0.2.7' };
  const claim = { name: 'Test  Member', clubId: 'club-05', role: 'Member', email: 'Member@example.com', consent: true };
  const send = (body: unknown, headers = visitor) => badges.POST(request('badges', 'POST', body, headers));
  type Row = { id: string; name: string; email: string; status: string; number?: string; sent?: string };
  const list = async () => (await (await claims.GET(request('claims'))).json()) as Row[];
  const act = (id: string, action: string, headers = {}) =>
    claims.PATCH(request(`claims?id=${id}`, 'PATCH', { action }, headers));

  expect(await (await badges.GET(request('badges', 'GET', undefined, visitor))).json()).toEqual({ open: true });
  for (const bad of [
    { name: ' ' },
    { name: 'x'.repeat(61) },
    { clubId: 'nope' },
    { role: '' },
    { email: 'member' },
    { email: 'a@b.lk?bcc=c@d.lk' },
    { email: 'a@b.lk,c@d.lk' },
    { consent: false },
    { consent: 'yes' },
  ]) {
    expect((await send({ ...claim, ...bad })).status, JSON.stringify(bad)).toBe(400);
  }
  const first = await send(claim);
  expect(first.status).toBe(201);
  expect(await first.json()).toEqual({ ok: true });
  await send({ ...claim, status: 'approved', number: 'RB-2027-9999' }); // The same claim again.
  await send({ ...claim, name: 'Second Member', clubId: 'regional-board', role: 'President' });

  const rows = await list();
  expect(rows.map((r) => [r.name, r.email, r.status, r.number])).toEqual([
    ['Second Member', 'member@example.com', 'pending', undefined],
    ['Test Member', 'member@example.com', 'pending', undefined],
  ]);
  const [second, member] = rows;
  expect((await claims.GET(request('claims', 'GET', undefined, visitor))).status).toBe(401);
  expect((await act(member.id, 'approve', visitor)).status).toBe(401);
  expect((await claims.DELETE(request(`claims?id=${member.id}`, 'DELETE', undefined, visitor))).status).toBe(401);

  expect((await act(member.id, 'sent')).status).toBe(409);
  expect(await (await act(member.id, 'approve')).json()).toMatchObject({ status: 'approved', number: 'RB-2027-0001' });
  expect((await act(member.id, 'approve')).status).toBe(409);
  expect((await act(member.id, 'reject')).status).toBe(409);
  expect((await act(member.id, 'sent')).status).toBe(200);
  // A deleted claim's number is not given out again.
  await claims.DELETE(request(`claims?id=${member.id}`, 'DELETE'));
  expect(await (await act(second.id, 'approve')).json()).toMatchObject({ number: 'RB-2027-0002' });
  expect((await act('nope', 'approve')).status).toBe(404);

  const statuses = [];
  for (let i = 0; i < 41; i++) statuses.push((await send({ ...claim, email: 'a@example.com' }, { ...visitor, 'x-forwarded-for': '192.0.2.8' })).status);
  expect(statuses.at(-2)).toBe(200);
  expect(statuses.at(-1)).toBe(429);
});

it('renames a club everywhere and refuses duplicate names', async () => {
  const patch = (id: string, name: string) =>
    clubs.PATCH(request(`clubs?id=${id}`, 'PATCH', { name, location: 'Rajagiriya' }));
  expect((await patch('club-07', 'Rajagiriya Youth Club')).status).toBe(200);
  expect((await patch('club-08', 'rajagiriya youth club')).status).toBe(409);
  expect((await patch('club-99', 'New')).status).toBe(404);
  const { standings } = (await (await leaderboard.GET(request('leaderboard'))).json()) as { standings: { name: string }[] };
  expect(standings).toHaveLength(20);
  expect(standings.map((s) => s.name)).toContain('Rajagiriya Youth Club');
});

it('keeps reasons and event counts out of the public leaderboard', async () => {
  const body = await (await leaderboard.GET(request('leaderboard', 'GET', undefined, { cookie: '' }))).text();
  expect(body).toContain('"marks"');
  expect(body).not.toMatch(/"(entries|reason|events|categories)"|Dansala/);
});

it('limits login attempts per address', async () => {
  const attempt = () =>
    session.POST(request('session', 'POST', { password: 'wrong' }, { 'x-forwarded-for': '192.0.2.1' }));
  for (let i = 0; i < 10; i++) expect((await attempt()).status).toBe(401);
  expect((await attempt()).status).toBe(429);
});

it('talks to Redis in the shape the REST API uses', async () => {
  const fetchMock = vi.fn(async (_url: string, init: RequestInit) => {
    const commands = JSON.parse(String(init.body)) as string[][];
    return Response.json(
      commands.map(([name]) => ({ result: name === 'HGETALL' ? ['a', '{"x":1}'] : name === 'HGET' ? '"b"' : name === 'INCR' || name === 'HINCRBY' ? 3 : 'OK' }))
    );
  });
  vi.stubGlobal('fetch', fetchMock);
  const store = redisStore('https://redis.test/', 'token');
  expect(await store.all('events')).toEqual({ a: { x: 1 } });
  expect(await store.get('pictures', 'a')).toBe('b');
  expect(await store.increment('login:x', 60)).toBe(3);
  expect(await store.next('badges-2027')).toBe(3);
  expect(fetchMock.mock.calls[0][0]).toBe('https://redis.test/multi-exec');
  vi.unstubAllGlobals();
});

it('shows the starting events until the board deletes them', async () => {
  const top = async () => {
    const board = (await (await leaderboard.GET(request('leaderboard'))).json()) as {
      standings: { clubId: string; rank: number; marks: number }[];
    };
    return board.standings.filter((s) => s.marks > 0).map((s) => [s.clubId, s.rank, s.marks]);
  };
  vi.useFakeTimers({ now: new Date('2026-12-26T06:00:00Z'), toFake: ['Date'] });
  expect(await top()).toEqual([
    // Tied clubs are listed by name: Lions, then War Lions.
    ['club-05', 1, 16],
    ['club-01', 1, 16],
    ['club-13', 3, 5],
    ['club-02', 4, 2],
  ]);
  expect((await events.DELETE(request('events?id=start-golden-public-event', 'DELETE'))).status).toBe(200);
  expect(await top()).toHaveLength(3);
  vi.useRealTimers();
});

it('still shows the clubs and starting marks when no database is connected', async () => {
  vi.resetModules();
  vi.stubEnv('VERCEL', '1');
  const offline = await import('../api/leaderboard');
  const response = await offline.GET(request('leaderboard'));
  expect(response.status).toBe(200);
  expect(((await response.json()) as { standings: unknown[] }).standings).toHaveLength(20);

  const form = await import('../api/badges');
  expect(await (await form.GET(request('badges'))).json()).toEqual({ open: false });
  const claim = { name: 'A', clubId: 'club-01', role: 'Member', email: 'a@example.com', consent: true };
  expect((await form.POST(request('badges', 'POST', claim))).status).toBe(503);
});
