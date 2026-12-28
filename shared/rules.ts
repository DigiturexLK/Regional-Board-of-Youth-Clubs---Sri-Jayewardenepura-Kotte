// The youth club competition rules. Change the values here: scoring, the
// leaderboard page and the dashboard all read from this file.

export const EVENT_CATEGORIES = ['Sports', 'Training', 'Cultural', 'Social', 'Other'] as const;
export type EventCategory = (typeof EVENT_CATEGORIES)[number];

/** Most members of one club that can be recorded for one program. Catches typing mistakes. */
export const MAX_MEMBERS = 500;

export interface Rules {
  /** For organizing an event. */
  marksPerEvent: number;
  /** For taking part in a public event that someone else organized. */
  marksForTakingPart: number;
  /** For each club member who takes part in a national or district program. */
  marksPerMember: number;
  /** First and last event dates that count, inclusive (YYYY-MM-DD). */
  seasonStart: string;
  seasonEnd: string;
  /** Events run by several clubs: 'full' gives each club all the marks, 'split' shares them. */
  jointEvents: 'full' | 'split';
}

export const RULES: Rules = {
  marksPerEvent: 10,
  marksForTakingPart: 5,
  marksPerMember: 2,
  seasonStart: '2026-12-01',
  seasonEnd: '2027-11-30',
  jointEvents: 'full',
};

/** 2027-11-30 as "30 November 2027". */
export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** The rules in plain words, built from the values so the two cannot disagree. */
export function describeRules(rules: Rules): string[] {
  return [
    `A club earns ${rules.marksPerEvent} marks for each event it organizes.`,
    `A club earns ${rules.marksForTakingPart} marks for taking part in a public event that someone else organizes.`,
    `For a national or district program, a club earns ${rules.marksPerMember} marks for each of its members who takes part.`,
    `Only events held from ${formatDate(rules.seasonStart)} to ${formatDate(rules.seasonEnd)} count, and only after they have taken place.`,
    'Only events recorded by the Regional Board count.',
    rules.jointEvents === 'full'
      ? 'When clubs organize an event together, each club earns the full marks.'
      : 'When clubs organize an event together, the marks are shared equally between them.',
    'If clubs have equal marks, the club with more kinds of event ranks higher. If they are still equal, they share the rank.',
  ];
}
