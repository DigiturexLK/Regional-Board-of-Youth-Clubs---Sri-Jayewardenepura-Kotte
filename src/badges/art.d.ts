/** What is printed on a badge and a certificate. */
export interface BadgeData {
  name: string;
  club: string;
  role: string;
  year: string;
  no: string;
  /** Issue date in words, such as "5 January 2027". */
  date: string;
  sign1: string;
  sign2: string;
}

/** Complete SVG pictures. The badge is square and the certificate is A4 landscape. */
export function badgeSVG(data: BadgeData): string;
export function certSVG(data: BadgeData): string;

/** Puts the animated badge inside an element. */
export function mountBadge(
  element: HTMLElement,
  options?: { year?: string; label?: string; pauseLabel?: string; playLabel?: string }
): { destroy: () => void };
