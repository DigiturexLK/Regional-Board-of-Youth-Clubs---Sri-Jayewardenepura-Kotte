import type { Club } from './clubs.js';
import type { EventCategory, Rules } from './rules.js';

export interface ClubEvent {
  id: string;
  title: string;
  /** Why the clubs earned these marks. Only the board sees it. */
  reason?: string;
  /** YYYY-MM-DD */
  date: string;
  /** Shown instead of the date when the exact day is not known, such as "December 2026". */
  when?: string;
  category: EventCategory;
  /** Clubs that organized it. Empty when no club did. */
  clubIds: string[];
  /** Clubs that took part without organizing. */
  participantIds?: string[];
  /** For a national or district program: how many members of each club took part. */
  memberCounts?: Record<string, number>;
}

/** One reason a club has marks. */
export interface MarkEntry {
  eventId: string;
  reason: string;
  role: 'organized' | 'tookPart' | 'members';
  /** How many members took part, for the role 'members'. */
  members: number;
  marks: number;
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
  /** Where the marks came from, in the order of the events given. */
  entries: MarkEntry[];
}

export interface Leaderboard {
  rules: Rules;
  status: 'upcoming' | 'running' | 'finished';
  standings: Standing[];
  /** Set once the season is over. More than one name means a tie. */
  winners: string[];
}

/** What visitors get: no reasons or event counts, which are for the board. */
export interface PublicLeaderboard extends Omit<Leaderboard, 'standings'> {
  standings: Omit<Standing, 'events' | 'categories' | 'entries'>[];
}

export const forVisitors = (board: Leaderboard): PublicLeaderboard => ({
  ...board,
  standings: board.standings.map(({ rank, clubId, name, location, logo, marks }) => ({
    rank, clubId, name, location, logo, marks,
  })),
});

/** Today's date in Sri Lanka as YYYY-MM-DD. */
export function todayInSriLanka(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo' }).format(now);
}

const round = (marks: number) => Math.round(marks * 100) / 100;

/** What a club did at an event and the marks for it. */
function earned(clubId: string, event: ClubEvent, rules: Rules): Pick<MarkEntry, 'role' | 'members' | 'marks'> {
  if (event.clubIds.includes(clubId)) {
    const marks = rules.jointEvents === 'split' ? rules.marksPerEvent / event.clubIds.length : rules.marksPerEvent;
    return { role: 'organized', members: 0, marks };
  }
  if (event.participantIds?.includes(clubId)) return { role: 'tookPart', members: 0, marks: rules.marksForTakingPart };
  const members = event.memberCounts?.[clubId] ?? 0;
  return { role: 'members', members, marks: members * rules.marksPerMember };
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
    const entries: MarkEntry[] = [];
    let marks = 0;

    for (const event of counted) {
      const worth = earned(club.id, event, rules);
      if (worth.marks === 0) continue;
      categories.add(event.category);
      marks += worth.marks;
      entries.push({ eventId: event.id, reason: event.reason || event.title, ...worth, marks: round(worth.marks) });
    }

    return {
      clubId: club.id,
      name: club.name,
      location: club.location,
      logo: club.logo,
      marks: round(marks),
      events: entries.length,
      categories: categories.size,
      entries,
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
