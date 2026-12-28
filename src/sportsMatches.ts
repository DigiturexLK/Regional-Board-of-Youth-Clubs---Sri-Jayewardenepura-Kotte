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

export const RECENT_RESULTS: MatchResult[] = [
  { date: '2026-12-22', sport: 'Cricket', clubIds: ['club-02', 'club-04'], winnerId: 'club-02', score: 'by 45 runs', sample: true },
  { date: '2026-12-21', sport: 'Football', clubIds: ['club-06', 'club-07'], winnerId: 'club-06', score: '3-1', sample: true },
  { date: '2026-12-20', sport: 'Volleyball', clubIds: ['club-08', 'club-09'], winnerId: 'club-08', score: '3-0', sample: true },
  { date: '2026-12-19', sport: 'Basketball', clubIds: ['club-10', 'club-11'], winnerId: 'club-11', score: '78-65', sample: true },
];

export const UPCOMING_MATCHES: UpcomingMatch[] = [
  { date: '2027-01-16', time: '15:00', sport: 'Cricket', clubIds: ['club-12', 'club-13'], venue: 'Kotte Cricket Ground', sample: true },
  { date: '2027-01-17', time: '16:30', sport: 'Football', clubIds: ['club-14', 'club-15'], venue: 'Municipal Football Field', sample: true },
  { date: '2027-01-18', time: '14:00', sport: 'Volleyball', clubIds: ['club-16', 'club-17'], venue: 'Community Sports Center', sample: true },
];

export const CULTURAL_RESULTS: MatchResult[] = [
  { date: '2026-12-20', sport: 'Dancing', clubIds: ['club-16', 'club-03'], winnerId: 'club-16', score: 'by 7 points', sample: true },
  { date: '2026-12-19', sport: 'Singing', clubIds: ['club-12', 'club-18'], winnerId: 'club-18', score: 'by 4 points', sample: true },
  { date: '2026-12-18', sport: 'Debating', clubIds: ['club-14', 'club-20'], winnerId: 'club-14', score: '2-1', sample: true },
];

export const CULTURAL_UPCOMING: UpcomingMatch[] = [
  { date: '2027-01-23', time: '15:00', sport: 'Dancing', clubIds: ['club-05', 'club-13'], venue: 'Community Hall', sample: true },
  { date: '2027-01-24', time: '16:00', sport: 'Singing', clubIds: ['club-01', 'club-19'], venue: 'Community Hall', sample: true },
  { date: '2027-01-30', time: '10:00', sport: 'Debating', clubIds: ['club-11', 'club-17'], venue: 'Community Hall', sample: true },
];
