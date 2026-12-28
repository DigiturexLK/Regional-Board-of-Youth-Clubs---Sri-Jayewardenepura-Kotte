// Badge claims hold names and email addresses, so everything here is for board members only.
import { requireBoardMember } from '../server/auth.js';
import { loadClaims } from '../server/data.js';
import { handle, HttpError, idParam, json, readJson } from '../server/http.js';
import { getStore } from '../server/store.js';
import { BADGE_YEAR, type Claim } from '../shared/badges.js';
import { todayInSriLanka } from '../shared/leaderboard.js';

export const GET = handle(async (request) => {
  requireBoardMember(request);
  return json(await loadClaims());
});

export const PATCH = handle(async (request) => {
  requireBoardMember(request);
  const { action } = await readJson(request);
  const store = getStore();
  const claim = await store.get<Claim>('claims', idParam(request));
  if (!claim) throw new HttpError(404, 'That claim does not exist.');

  let change: Partial<Claim>;
  if ((action === 'approve' || action === 'reject') && claim.status !== 'pending') {
    throw new HttpError(409, 'That claim has already been checked.');
  }
  if (action === 'approve') {
    const count = await store.next(`badges-${BADGE_YEAR}`);
    change = {
      status: 'approved',
      number: `RB-${BADGE_YEAR}-${String(count).padStart(4, '0')}`,
      issued: todayInSriLanka(),
    };
  } else if (action === 'reject') {
    change = { status: 'rejected' };
  } else if (action === 'sent') {
    if (claim.status !== 'approved') throw new HttpError(409, 'Approve the claim first.');
    change = { sent: todayInSriLanka() };
  } else {
    throw new HttpError(400, 'Choose what to do with the claim.');
  }
  const saved = { ...claim, ...change };
  await store.put('claims', claim.id, saved);
  return json(saved);
});

export const DELETE = handle(async (request) => {
  requireBoardMember(request);
  await getStore().remove('claims', idParam(request));
  return json({ ok: true });
});
