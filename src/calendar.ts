// The Regional Board's events for the year. Add, change or remove them here.
export const CALENDAR_YEAR = 2027;

export interface CalendarEvent {
  title: string;
  category: 'Training' | 'Cultural' | 'Religious' | 'Sports' | 'Awards';
  /** 1 for January to 12 for December. */
  month: number;
  /** What is known of the date, such as "18 June 2027". Leave it out if only the month is known. */
  when?: string;
  description: string;
}

export const CALENDAR_EVENTS: CalendarEvent[] = [
  {
    title: 'Leadership Building Camp',
    category: 'Training',
    month: 2,
    description: 'A camp for youth club members to build their leadership skills.',
  },
  {
    title: 'Sinhala and Hindu New Year Event',
    category: 'Cultural',
    month: 4,
    description: 'The youth clubs of Kotte celebrate the New Year together.',
  },
  {
    title: 'Poson Poya Program',
    category: 'Religious',
    month: 6,
    when: 'Poson Poya Day, 18 June 2027',
    description: 'A program by the youth clubs for Poson Poya.',
  },
  {
    title: 'Annual Sports Meet',
    category: 'Sports',
    month: 9,
    description: 'The yearly sports meet between the youth clubs.',
  },
  {
    title: 'Youth Club Award Ceremony',
    category: 'Awards',
    month: 12,
    when: 'Second week of December 2027',
    description: 'The yearly award ceremony for the youth clubs, after the leaderboard closes on 30 November.',
  },
];

export const monthName = (month: number) =>
  new Date(Date.UTC(CALENDAR_YEAR, month - 1, 1)).toLocaleDateString('en-GB', { month: 'long', timeZone: 'UTC' });

export const eventDate = (event: CalendarEvent) => event.when ?? `${monthName(event.month)} ${CALENDAR_YEAR}`;
