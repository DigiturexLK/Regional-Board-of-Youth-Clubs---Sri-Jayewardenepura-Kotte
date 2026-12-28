/** Overall winners of the annual youth club meet. Each win is one star. */
export const MEET_WINS: { year: number; clubId: string }[] = [
  { year: 2025, clubId: 'club-01' },
  { year: 2026, clubId: 'club-05' },
];

export const meetWinText = (year: number) => `${year} Sri Jayewardenepura Kotte Annual Youth Club Meet Winners`;
