import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { AWARDS } from '../src/awards';
import { BOARD } from '../src/board';
import { CALENDAR_EVENTS } from '../src/calendar';
import { SINHALA } from '../src/sinhala';
import { CULTURAL_RESULTS, CULTURAL_UPCOMING, RECENT_RESULTS, UPCOMING_MATCHES } from '../src/sportsMatches';
import { ROLES } from '../shared/badges';
import { DEFAULT_CLUBS } from '../shared/clubs';
import { POST_TYPES } from '../shared/posts';
import { describeRules, fill, formatDate, MONTHS, RULES } from '../shared/rules';

it('keeps every {gap} in the Sinhala text', () => {
  const gaps = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
  for (const [english, sinhala] of Object.entries(SINHALA)) expect(gaps(sinhala), english).toEqual(gaps(english));
});

it('writes dates in both languages', () => {
  expect(formatDate('2027-11-30')).toBe('30 November 2027');
  expect(formatDate('2027-11-30', (text, values) => fill(SINHALA[text] ?? text, values))).toBe('2027 නොවැම්බර් 30');
});

it('gives every board member a known club and an existing photo', () => {
  for (const { name, club, note, photo } of BOARD.flatMap(({ members }) => members)) {
    expect(note ?? DEFAULT_CLUBS.some(({ id }) => id === club), name).toBeTruthy();
    if (photo) expect(existsSync(`public/board/${photo}.jpg`), name).toBe(true);
  }
});

it('has Sinhala for the text on the pages', () => {
  const files = ['src/pages', 'src/components'].flatMap((dir) =>
    readdirSync(dir).filter((name) => name.endsWith('.tsx')).map((name) => `${dir}/${name}`)
  );
  const used = files.flatMap((file) =>
    [...readFileSync(file, 'utf8').matchAll(/\b(?:t\(|alt: )'([^']+)'/g)].map((match) => match[1])
  );
  expect(used.length).toBeGreaterThan(100);
  const rules: string[] = [];
  for (const jointEvents of ['full', 'split'] as const) {
    describeRules({ ...RULES, jointEvents }, (text) => {
      rules.push(text);
      return text;
    });
  }
  const data = [
    ...MONTHS,
    ...AWARDS,
    ...POST_TYPES,
    ...ROLES,
    ...BOARD.flatMap(({ title, members }) => [title, ...members.flatMap((m) => [m.position, ...(m.note ? [m.note] : [])])]),
    ...CALENDAR_EVENTS.flatMap((e) => [e.title, e.category, e.description, ...(e.when ? [e.when] : [])]),
    ...[...RECENT_RESULTS, ...UPCOMING_MATCHES, ...CULTURAL_RESULTS, ...CULTURAL_UPCOMING].map((m) => m.sport),
    ...[...UPCOMING_MATCHES, ...CULTURAL_UPCOMING].map((m) => m.venue),
    // Scores made of numbers alone, such as 3-1, stay as they are.
    ...[...RECENT_RESULTS, ...CULTURAL_RESULTS].map((m) => m.score).filter((score) => /[a-z]/.test(score)),
  ];
  expect([...used, ...rules, ...data].filter((text) => !(text in SINHALA))).toEqual([]);
});
