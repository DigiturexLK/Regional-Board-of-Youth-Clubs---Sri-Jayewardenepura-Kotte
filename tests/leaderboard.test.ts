import { describe, expect, it } from 'vitest';
import type { Club } from '../shared/clubs';
import { buildLeaderboard, todayInSriLanka, type ClubEvent } from '../shared/leaderboard';
import type { Rules } from '../shared/rules';

const rules: Rules = {
  marksPerEvent: 10,
  marksForTakingPart: 5,
  seasonStart: '2027-01-01',
  seasonEnd: '2027-11-30',
  maxEventsPerMonth: 2,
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
  it('applies the monthly limit per club, and can be turned off', () => {
    const events = [1, 2, 3].map((d) => event(`2027-02-0${d}`, ['a']));
    expect(marks([...events, event('2027-03-01', ['a'])]).a).toBe(30);
    expect(board(events).standings[0].overLimit).toBe(1);
    expect(marks(events, undefined, { ...rules, maxEventsPerMonth: null }).a).toBe(30);
  });
  it('gives 5 marks for taking part, and organized events use up the monthly limit first', () => {
    const publicEvent = (date: string) => ({ ...event(date, []), participantIds: ['a'] });
    expect(marks([publicEvent('2027-02-01'), event('2027-02-02', ['b'])])).toEqual({ a: 5, b: 10, c: 0 });
    const february = [publicEvent('2027-02-01'), publicEvent('2027-02-02'), event('2027-02-20', ['a'])];
    expect(board(february).standings[0]).toMatchObject({ clubId: 'a', marks: 15, events: 2, overLimit: 1 });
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
