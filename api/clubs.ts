import { requireBoardMember } from '../server/auth.js';
import { loadClubs } from '../server/data.js';
import { handle, HttpError, idParam, json, readJson, text } from '../server/http.js';
import { getStore } from '../server/store.js';

export const GET = handle(async () => json(await loadClubs()));

export const PATCH = handle(async (request) => {
  requireBoardMember(request);
  const id = idParam(request);
  const body = await readJson(request);
  const name = text(body.name, 'Club name');
  const location = text(body.location, 'Location');

  const clubs = await loadClubs();
  if (!clubs.some((c) => c.id === id)) throw new HttpError(404, 'That club does not exist.');
  if (clubs.some((c) => c.id !== id && c.name.toLowerCase() === name.toLowerCase())) {
    throw new HttpError(409, 'Another club already has that name.');
  }
  await getStore().put('clubs', id, { name, location });
  return json({ id, name, location });
});
