import { describe, expect, it } from 'vitest';
import type { Club } from '../shared/clubs';
import { buildLeaderboard, todayInSriLanka, type ClubEvent } from '../shared/leaderboard';
import type { Rules } from '../shared/rules';

const rules: Rules = {
  marksPerEvent: 10,
  marksForTakingPart: 5,
  marksPerMember: 2,
  seasonStart: '2027-01-01',
  seasonEnd: '2027-11-30',
  jointEvents: 'full',
};
const clubs: Club[] = ['a', 'b', 'c'].map((id) => ({ id, name: id.toUpperCase(), location: 'Kotte' }));
let n = 0;
const event = (date: string, clubIds: string[], category: ClubEvent['category'] = 'Sports'): ClubEvent => ({
  id: String(n++),
  title: 'Event',
  date,
  category,
  clubIds,
});
const board = (events: ClubEvent[], today = '2027-06-15', r = rules) => buildLeaderboard(clubs, events, r, today);
const marks = (events: ClubEvent[], today?: string, r?: Rules) =>
  Object.fromEntries(board(events, today, r).standings.map((s) => [s.clubId, s.marks]));

describe('buildLeaderboard', () => {
  it('gives 10 marks per event', () => {
    expect(marks([event('2027-02-01', ['a']), event('2027-03-01', ['a']), event('2027-03-01', ['b'])])).toEqual({
      a: 20,
      b: 10,
      c: 0,
    });
  });
  it('counts both season boundary dates but nothing outside them', () => {
    const events = ['2026-12-31', '2027-01-01', '2027-11-30', '2027-12-01'].map((d) => event(d, ['a']));
    expect(marks(events, '2027-12-05').a).toBe(20);
  });
  it('waits until an event has taken place', () => {
    const events = [event('2027-06-15', ['a']), event('2027-06-16', ['b'])];
    expect(marks(events)).toMatchObject({ a: 10, b: 0 });
  });
  it('gives marks for every event in a month, without a limit', () => {
    const events = [1, 2, 3, 4, 5, 6].map((d) => event(`2027-02-0${d}`, ['a']));
    expect(board(events).standings[0]).toMatchObject({ clubId: 'a', marks: 60, events: 6 });
  });
  it('gives 5 marks for taking part', () => {
    const publicEvent = { ...event('2027-02-01', []), participantIds: ['a'] };
    expect(marks([publicEvent, event('2027-02-02', ['b'])])).toEqual({ a: 5, b: 10, c: 0 });
  });
  it('gives 2 marks for each member at a national or district program', () => {
    const program = { ...event('2027-02-01', []), memberCounts: { a: 5, b: 1 } };
    expect(marks([program, event('2027-02-02', ['b'])])).toEqual({ a: 10, b: 12, c: 0 });
  });
  it('lists the reason for all the marks', () => {
    const program = { ...event('2027-02-01', []), reason: 'Youth camp', memberCounts: { a: 3 } };
    const { marks: total, entries } = board([program, event('2027-02-02', ['a']), event('2027-09-01', ['a'])]).standings[0];
    expect(entries).toMatchObject([
      { reason: 'Youth camp', role: 'members', members: 3, marks: 6 },
      // Without a reason, the event's name is shown.
      { reason: 'Event', role: 'organized', marks: 10 },
    ]);
    expect(total).toBe(16);
  });
  it('gives full or split marks for joint events', () => {
    const events = [event('2027-02-01', ['a', 'b'])];
    expect(marks(events)).toMatchObject({ a: 10, b: 10 });
    expect(marks(events, undefined, { ...rules, jointEvents: 'split' })).toMatchObject({ a: 5, b: 5 });
  });
  it('breaks ties by kinds of event, then shares the rank', () => {
    const events = [
      event('2027-02-01', ['a']),
      event('2027-02-02', ['a']),
      event('2027-02-01', ['b']),
      event('2027-02-02', ['b'], 'Cultural'),
    ];
    expect(board(events).standings.map((s) => [s.clubId, s.rank])).toEqual([['b', 1], ['a', 2], ['c', 3]]);
    expect(board([event('2027-02-01', ['a', 'b'])]).standings.map((s) => s.rank)).toEqual([1, 1, 3]);
  });
  it('names winners only after the season ends', () => {
    const events = [event('2027-02-01', ['a'])];
    expect(board(events, '2027-11-30')).toMatchObject({ status: 'running', winners: [] });
    expect(board(events, '2027-12-01')).toMatchObject({ status: 'finished', winners: ['A'] });
    expect(board([], '2027-12-01').winners).toEqual([]);
    expect(board([], '2026-12-26').status).toBe('upcoming');
  });
});

it('uses the Sri Lankan date', () => {
  expect(todayInSriLanka(new Date('2027-11-30T19:00:00Z'))).toBe('2027-12-01');
});
