import type { ClubEvent } from './leaderboard.js';

// Events the board reported before it began recording them in the dashboard.
// They appear in the dashboard like any other event and can be deleted there.
export const STARTING_EVENTS: ClubEvent[] = [
  // The board said "Poya Day". Unduvap Poya was on 23 December 2026.
  {
    id: 'start-ball-lions-poya',
    title: 'Poya Day event by War Lions Youth Club',
    date: '2026-12-23',
    category: 'Cultural',
    clubIds: ['club-01'],
  },
  {
    id: 'start-bandaranayakapura-lions-poya',
    title: 'Poya Day event by Lions Youth Club',
    date: '2026-12-23',
    category: 'Cultural',
    clubIds: ['club-05'],
  },
  {
    id: 'start-golden-public-event',
    title: 'Public event in Ethul Kotte',
    // The board gave no exact date, only that the event had taken place.
    date: '2026-12-26',
    category: 'Other',
    clubIds: [],
    participantIds: ['club-13'],
  },
];
