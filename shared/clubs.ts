export interface Club {
  id: string;
  name: string;
  location: string;
  /** Path of a picture in public/. */
  logo?: string;
  members?: number;
  activities?: string[];
  achievements?: number;
  contact?: { phone: string; email: string };
  established?: number;
  description?: string;
}

// Sample clubs the site already showed. Replace them as the real clubs arrive.
const SAMPLE_CLUBS: Club[] = [
  {
    id: 'club-01',
    name: 'Kotte Sports Club',
    location: 'Kotte Central',
    members: 85,
    activities: ['Cricket', 'Football', 'Volleyball'],
    achievements: 12,
    contact: { phone: '+94 77 123 4567', email: 'kottesports@gmail.com' },
    established: 2018,
    description: 'A vibrant youth club focused on developing cricket and football talent in the Kotte area.',
  },
  {
    id: 'club-02',
    name: 'Jayewardenepura Athletic Club',
    location: 'Jayewardenepura',
    members: 72,
    activities: ['Athletics', 'Swimming', 'Basketball'],
    achievements: 8,
    contact: { phone: '+94 77 234 5678', email: 'jayathletic@gmail.com' },
    established: 2019,
    description: 'Specializing in track and field events, swimming, and basketball training for youth.',
  },
  {
    id: 'club-03',
    name: 'Unity Youth Center',
    location: 'Thalawathugoda',
    members: 94,
    activities: ['Football', 'Basketball', 'Volleyball'],
    achievements: 15,
    contact: { phone: '+94 77 345 6789', email: 'unityyouth@gmail.com' },
    established: 2017,
    description: 'A community-focused club promoting teamwork and leadership through various sports.',
  },
  {
    id: 'club-04',
    name: 'Future Champions Club',
    location: 'Battaramulla',
    members: 68,
    activities: ['Cricket', 'Athletics', 'Swimming'],
    achievements: 10,
    contact: { phone: '+94 77 456 7890', email: 'futurechamps@gmail.com' },
    established: 2020,
    description: 'Developing young talent in cricket, athletics, and swimming with professional coaching.',
  },
  {
    id: 'club-05',
    name: 'Panadura Youth FC',
    location: 'Panadura',
    members: 56,
    activities: ['Football', 'Volleyball'],
    achievements: 6,
    contact: { phone: '+94 77 567 8901', email: 'panadurafc@gmail.com' },
    established: 2021,
    description: 'Football-focused club with strong community engagement and youth development programs.',
  },
  {
    id: 'club-06',
    name: 'Victoria Sports Academy',
    location: 'Nugegoda',
    members: 103,
    activities: ['Cricket', 'Football', 'Basketball', 'Volleyball'],
    achievements: 18,
    contact: { phone: '+94 77 678 9012', email: 'victoria@gmail.com' },
    established: 2016,
    description: 'One of the largest youth clubs with comprehensive sports programs and facilities.',
  },
];

// Real clubs, confirmed by the board. Keep the order: ids follow the position.
const REAL_CLUBS: Omit<Club, 'id'>[] = [
  {
    name: 'Bandaranayakapura Lions Youth Club',
    location: 'Bandaranayakapura',
    logo: '/logos/clubs/bandaranayakapura-lions.png',
  },
];

export const CLUB_COUNT = 20;

const KNOWN_CLUBS: Partial<Club>[] = [...SAMPLE_CLUBS, ...REAL_CLUBS];

export const DEFAULT_CLUBS: Club[] = Array.from({ length: CLUB_COUNT }, (_, i) => ({
  id: `club-${String(i + 1).padStart(2, '0')}`,
  name: `Youth Club ${i + 1}`,
  location: 'Details to be added',
  ...KNOWN_CLUBS[i],
}));
