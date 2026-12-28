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
  /** For a national or district program: how many members of each club took part. */
  memberCounts?: Record<string, number>;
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

/** Marks an event is worth to a club. */
function marksFor(clubId: string, event: ClubEvent, rules: Rules): number {
  if (event.clubIds.includes(clubId)) {
    return rules.jointEvents === 'split' ? rules.marksPerEvent / event.clubIds.length : rules.marksPerEvent;
  }
  if (event.participantIds?.includes(clubId)) return rules.marksForTakingPart;
  return (event.memberCounts?.[clubId] ?? 0) * rules.marksPerMember;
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
    const categories = new Set<EventCategory>();
    let marks = 0;
    let scored = 0;

    for (const event of counted) {
      const worth = marksFor(club.id, event, rules);
      if (worth === 0) continue;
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
