import type { Claim } from '../shared/badges.js';
import { DEFAULT_CLUBS, type Club } from '../shared/clubs.js';
import type { ClubEvent } from '../shared/leaderboard.js';
import { SAMPLE_POSTS, type Post } from '../shared/posts.js';
import { STARTING_EVENTS } from '../shared/startingEvents.js';
import { getStore, StoreNotConfigured } from './store.js';

/** Saved records. Without a database there are none, so visitors see the built-in data. */
async function saved<T>(collection: string): Promise<Record<string, T>> {
  try {
    return await getStore().all<T>(collection);
  } catch (error) {
    if (error instanceof StoreNotConfigured) return {};
    throw error;
  }
}

/** The default clubs with any changes the board has saved. */
export async function loadClubs(): Promise<Club[]> {
  const changes = await saved<Partial<Club>>('clubs');
  return DEFAULT_CLUBS.map((club) => ({ ...club, ...changes[club.id] }));
}

export async function loadEvents(): Promise<ClubEvent[]> {
  const starting = Object.fromEntries(STARTING_EVENTS.map((e) => [e.id, e]));
  // null marks a starting event that the board has deleted.
  const records: Record<string, ClubEvent | null> = { ...starting, ...(await saved<ClubEvent | null>('events')) };
  return Object.values(records)
    .filter((e): e is ClubEvent => e !== null)
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export async function deleteEvent(id: string): Promise<void> {
  if (STARTING_EVENTS.some((e) => e.id === id)) await getStore().put('events', id, null);
  else await getStore().remove('events', id);
}

/** Badge claims, newest first. They hold personal details: only for board members. */
export async function loadClaims(): Promise<Claim[]> {
  return Object.values(await saved<Claim>('claims')).sort((a, b) => b.date.localeCompare(a.date) || a.name.localeCompare(b.name));
}

/** Newest first, with the samples last. */
export async function loadPosts(): Promise<Post[]> {
  const samples = Object.fromEntries(SAMPLE_POSTS.map((p) => [p.id, p]));
  // null marks a sample that the board has deleted.
  const records: Record<string, Post | null> = { ...samples, ...(await saved<Post | null>('posts')) };
  return Object.values(records)
    .filter((p): p is Post => p !== null)
    .sort((a, b) => Number(a.sample ?? false) - Number(b.sample ?? false) || b.date.localeCompare(a.date));
}

export async function deletePost(id: string): Promise<void> {
  if (SAMPLE_POSTS.some((p) => p.id === id)) return getStore().put('posts', id, null);
  await getStore().remove('posts', id);
  await getStore().remove('pictures', id);
}
