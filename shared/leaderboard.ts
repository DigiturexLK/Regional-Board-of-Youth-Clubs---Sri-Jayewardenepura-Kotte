import type { Club } from './clubs.js';
import type { EventCategory, Rules } from './rules.js';

export interface ClubEvent {
  id: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  category: EventCategory;
  /** Clubs that organized it. Empty when no club did. */
  clubIds: string[];
  /** Clubs that took part without organizing. */
  participantIds?: string[];
}

export interface Standing {
  rank: number;
  clubId: string;
  name: string;
  location: string;
  logo?: string;
  marks: number;
  /** Events that earned marks. */
  events: number;
  /** Events held in the season that went over the monthly limit. */
  overLimit: number;
  /** Different kinds of event among those that earned marks. */
  categories: number;
}

export interface Leaderboard {
  rules: Rules;
  status: 'upcoming' | 'running' | 'finished';
  standings: Standing[];
  /** Set once the season is over. More than one name means a tie. */
  winners: string[];
}

/** Today's date in Sri Lanka as YYYY-MM-DD. */
export function todayInSriLanka(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo' }).format(now);
}

/** Marks an event is worth to a club, before the monthly limit. */
function marksFor(clubId: string, event: ClubEvent, rules: Rules): number {
  if (event.clubIds.includes(clubId)) {
    return rules.jointEvents === 'split' ? rules.marksPerEvent / event.clubIds.length : rules.marksPerEvent;
  }
  return event.participantIds?.includes(clubId) ? rules.marksForTakingPart : 0;
}

export function buildLeaderboard(
  clubs: Club[],
  events: ClubEvent[],
  rules: Rules,
  today: string
): Leaderboard {
  const counted = events.filter(
    (e) => e.date >= rules.seasonStart && e.date <= rules.seasonEnd && e.date <= today
  );

  const rows = clubs.map((club) => {
    const perMonth = new Map<string, number>();
    const categories = new Set<EventCategory>();
    let marks = 0;
    let scored = 0;
    let overLimit = 0;

    // Most marks first, then date order, to decide which events in a month score.
    const own = counted
      .map((event) => ({ event, worth: marksFor(club.id, event, rules) }))
      .filter(({ worth }) => worth > 0)
      .sort(
        (a, b) =>
          b.worth - a.worth || a.event.date.localeCompare(b.event.date) || a.event.id.localeCompare(b.event.id)
      );
    for (const { event, worth } of own) {
      const month = event.date.slice(0, 7);
      const used = perMonth.get(month) ?? 0;
      if (rules.maxEventsPerMonth !== null && used >= rules.maxEventsPerMonth) {
        overLimit++;
        continue;
      }
      perMonth.set(month, used + 1);
      categories.add(event.category);
      scored++;
      marks += worth;
    }

    return {
      clubId: club.id,
      name: club.name,
      location: club.location,
      logo: club.logo,
      marks: Math.round(marks * 100) / 100,
      events: scored,
      overLimit,
      categories: categories.size,
    };
  });

  rows.sort((a, b) => b.marks - a.marks || b.categories - a.categories || a.name.localeCompare(b.name));

  const standings: Standing[] = [];
  rows.forEach((row, i) => {
    const above = standings[i - 1];
    const tied = above && above.marks === row.marks && above.categories === row.categories;
    standings.push({ rank: tied ? above.rank : i + 1, ...row });
  });

  const status = today < rules.seasonStart ? 'upcoming' : today > rules.seasonEnd ? 'finished' : 'running';
  const winners =
    status === 'finished' ? standings.filter((s) => s.rank === 1 && s.marks > 0).map((s) => s.name) : [];
  return { rules, status, standings, winners };
}
