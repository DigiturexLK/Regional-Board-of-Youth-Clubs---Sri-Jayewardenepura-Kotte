import { randomUUID } from 'node:crypto';
import { requireBoardMember } from '../server/auth.js';
import { deleteEvent, loadClubs, loadEvents } from '../server/data.js';
import { handle, HttpError, idParam, json, readJson, text } from '../server/http.js';
import { getStore } from '../server/store.js';
import type { ClubEvent } from '../shared/leaderboard.js';
import { EVENT_CATEGORIES } from '../shared/rules.js';

function validDate(value: unknown): string {
  const date = text(value, 'Date');
  const parsed = new Date(`${date}T00:00:00Z`);
  // The round trip rejects dates such as 2027-02-30.
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
    throw new HttpError(400, 'Date must be a real date in the form YYYY-MM-DD.');
  }
  return date;
}

export const GET = handle(async (request) => {
  requireBoardMember(request);
  return json(await loadEvents());
});

export const POST = handle(async (request) => {
  requireBoardMember(request);
  const body = await readJson(request);
  const title = text(body.title, 'Event name');
  const date = validDate(body.date);
  const category = EVENT_CATEGORIES.find((c) => c === body.category);
  if (!category) throw new HttpError(400, 'Choose a kind of event.');

  const known = new Set((await loadClubs()).map((c) => c.id));
  const chosen = (value: unknown): string[] => {
    const ids = Array.isArray(value) ? [...new Set(value as unknown[])] : [];
    if (!ids.every((id): id is string => typeof id === 'string' && known.has(id))) {
      throw new HttpError(400, 'One of the chosen clubs does not exist.');
    }
    return ids;
  };
  const clubIds = chosen(body.clubIds);
  const participantIds = chosen(body.participantIds);
  if (clubIds.length + participantIds.length === 0) throw new HttpError(400, 'Choose at least one club.');
  if (participantIds.some((id) => clubIds.includes(id))) {
    throw new HttpError(400, 'A club cannot both organize an event and take part in it.');
  }

  const duplicate = (await loadEvents()).some(
    (e) => e.date === date && e.title.toLowerCase() === title.toLowerCase()
  );
  if (duplicate) throw new HttpError(409, 'An event with that name and date is already recorded.');

  const event: ClubEvent = { id: randomUUID(), title, date, category, clubIds, participantIds };
  await getStore().put('events', event.id, event);
  return json(event, { status: 201 });
});

export const DELETE = handle(async (request) => {
  requireBoardMember(request);
  await deleteEvent(idParam(request));
  return json({ ok: true });
});
