export interface Match {
  date: string;
  /** The sport, or the cultural contest. */
  sport: string;
  /** Ids from shared/clubs.ts, so a corrected club name shows here too. */
  clubIds: [string, string];
  /** Shows a "(Sample)" label. Leave it out for a real match. */
  sample?: boolean;
}

export interface MatchResult extends Match {
  winnerId: string;
  /** What follows "won", such as "by 45 runs" or "3-1". */
  score: string;
}

export interface UpcomingMatch extends Match {
  time: string;
  venue: string;
}

/** Listed first on the Results page, in this order: for now, the clubs that have logos. */
export const FIRST_CLUBS = ['club-01', 'club-05', 'club-11', 'club-13', 'club-19', 'club-03'];

export const RECENT_RESULTS: MatchResult[] = [
  { date: '2026-12-22', sport: 'Cricket', clubIds: ['club-11', 'club-13'], winnerId: 'club-11', score: 'by 45 runs', sample: true },
  { date: '2026-12-21', sport: 'Football', clubIds: ['club-05', 'club-19'], winnerId: 'club-05', score: '3-1', sample: true },
  { date: '2026-12-20', sport: 'Volleyball', clubIds: ['club-01', 'club-13'], winnerId: 'club-01', score: '3-0', sample: true },
  { date: '2026-12-19', sport: 'Basketball', clubIds: ['club-19', 'club-03'], winnerId: 'club-19', score: '78-65', sample: true },
];

export const UPCOMING_MATCHES: UpcomingMatch[] = [
  { date: '2027-01-16', time: '15:00', sport: 'Cricket', clubIds: ['club-01', 'club-05'], venue: 'Kotte Cricket Ground', sample: true },
  { date: '2027-01-17', time: '16:30', sport: 'Football', clubIds: ['club-11', 'club-19'], venue: 'Municipal Football Field', sample: true },
  { date: '2027-01-18', time: '14:00', sport: 'Volleyball', clubIds: ['club-13', 'club-03'], venue: 'Community Sports Center', sample: true },
];

export const CULTURAL_RESULTS: MatchResult[] = [
  { date: '2026-12-20', sport: 'Dancing', clubIds: ['club-13', 'club-19'], winnerId: 'club-13', score: 'by 7 points', sample: true },
  { date: '2026-12-19', sport: 'Singing', clubIds: ['club-05', 'club-11'], winnerId: 'club-11', score: 'by 4 points', sample: true },
  { date: '2026-12-18', sport: 'Debating', clubIds: ['club-01', 'club-19'], winnerId: 'club-19', score: '2-1', sample: true },
];

export const CULTURAL_UPCOMING: UpcomingMatch[] = [
  { date: '2027-01-23', time: '15:00', sport: 'Dancing', clubIds: ['club-05', 'club-13'], venue: 'Community Hall', sample: true },
  { date: '2027-01-24', time: '16:00', sport: 'Singing', clubIds: ['club-01', 'club-11'], venue: 'Community Hall', sample: true },
  { date: '2027-01-30', time: '10:00', sport: 'Debating', clubIds: ['club-19', 'club-03'], venue: 'Community Hall', sample: true },
];
