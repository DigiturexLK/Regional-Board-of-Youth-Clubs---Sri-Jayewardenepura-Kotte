import type { ClubEvent } from './leaderboard.js';

// Events the board reported before it began recording them in the dashboard.
// They appear in the dashboard like any other event and can be deleted there.
export const STARTING_EVENTS: ClubEvent[] = [
  // The board said "Poya Day". Unduvap Poya was on 23 December 2026.
  {
    id: 'start-ball-lions-poya',
    title: 'Poya Day Dansala by War Lions Youth Club',
    reason: 'Poya Day Dansala program',
    date: '2026-12-23',
    category: 'Cultural',
    clubIds: ['club-01'],
  },
  {
    id: 'start-bandaranayakapura-lions-poya',
    title: 'Poya Day event by Lions Youth Club',
    reason: 'Poya Day event at their temple',
    date: '2026-12-23',
    category: 'Cultural',
    clubIds: ['club-05'],
  },
  {
    id: 'start-golden-public-event',
    title: 'School bag donation program in Ethul Kotte',
    reason: 'Contribution to the school bag donation program in Ethul Kotte',
    // The board gave only the month. The day is needed to count the marks.
    date: '2026-12-26',
    when: 'December 2026',
    category: 'Social',
    clubIds: [],
    participantIds: ['club-13'],
  },
  {
    id: 'start-national-christmas',
    title: 'National youth Christmas event',
    reason: 'Took part in the national youth Christmas event',
    // The board gave only the month. The day is needed to count the marks.
    date: '2026-12-25',
    when: 'December 2026',
    category: 'Cultural',
    clubIds: [],
    memberCounts: { 'club-01': 3, 'club-02': 1, 'club-05': 3 },
  },
];
