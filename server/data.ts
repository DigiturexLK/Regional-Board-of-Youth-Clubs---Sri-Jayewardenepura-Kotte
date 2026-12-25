import { DEFAULT_CLUBS, type Club } from '../shared/clubs.js';
import type { ClubEvent } from '../shared/leaderboard.js';
import { getStore } from './store.js';

/** The default clubs with any changes the board has saved. */
export async function loadClubs(): Promise<Club[]> {
  const saved = await getStore().all<Partial<Club>>('clubs');
  return DEFAULT_CLUBS.map((club) => ({ ...club, ...saved[club.id] }));
}

export async function loadEvents(): Promise<ClubEvent[]> {
  const events = Object.values(await getStore().all<ClubEvent>('events'));
  return events.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}
