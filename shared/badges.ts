// E-badges and e-certificates: members claim them, the board approves each claim.

/** Printed on the badges and in their numbers, such as RB-2027-0001. */
export const BADGE_YEAR = 2027;

/** Who signs the certificates: left, then right. */
export const SIGNERS: [string, string] = ['President', 'Secretary'];

export const ROLES = ['Member', 'President', 'Vice President', 'Secretary', 'Assistant Secretary', 'Treasurer', 'Organizer'] as const;

/** Stands in for a club id when someone belongs to the board itself. */
export const REGIONAL_BOARD = 'regional-board';

export const MAX_NAME = 60;
export const MAX_ROLE = 30;

/** Holds personal details. Only board members may read it. */
export interface Claim {
  id: string;
  /** As it should be printed. */
  name: string;
  /** From shared/clubs.ts, or REGIONAL_BOARD. */
  clubId: string;
  role: string;
  email: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
  /** Given on approval, and never used again. */
  number?: string;
  issued?: string;
  /** When the board marked the email as sent. */
  sent?: string;
}
