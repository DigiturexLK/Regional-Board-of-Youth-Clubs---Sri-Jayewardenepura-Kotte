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
  seasonEnd: '2027-09-30',
  jointEvents: 'full',
};

/** Puts values into a text: fill('{n} clubs', { n: 20 }) is "20 clubs". */
export const fill = (text: string, values: Record<string, string | number> = {}) =>
  text.replace(/\{(\w+)\}/g, (gap, name: string) => String(values[name] ?? gap));

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** 2027-09-30 as "30 September 2027". Pass `t` to translate it: browsers often lack Sinhala month names. */
export function formatDate(date: string, t: typeof fill = fill): string {
  const [year, month, day] = date.split('-').map(Number);
  return t('{day} {month} {year}', { day, month: t(MONTHS[month - 1]), year });
}

/** The rules in plain words, built from the values so the two cannot disagree. Pass `t` to translate them. */
export function describeRules(rules: Rules, t: typeof fill = fill): string[] {
  return [
    t('A club earns {n} marks for each event it organizes.', { n: rules.marksPerEvent }),
    t('A club earns {n} marks for taking part in a public event that someone else organizes.', { n: rules.marksForTakingPart }),
    t('For a national or district program, a club earns {n} marks for each of its members who takes part.', { n: rules.marksPerMember }),
    t('Only events held from {start} to {end} count, and only after they have taken place.', {
      start: formatDate(rules.seasonStart, t),
      end: formatDate(rules.seasonEnd, t),
    }),
    t('Only events recorded by the Regional Board count.'),
    rules.jointEvents === 'full'
      ? t('When clubs organize an event together, each club earns the full marks.')
      : t('When clubs organize an event together, the marks are shared equally between them.'),
    t('If clubs have equal marks, the club with more kinds of event ranks higher. If they are still equal, they share the rank.'),
  ];
}
