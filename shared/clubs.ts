export interface Club {
  id: string;
  name: string;
  /** Area name with its number, such as "Rajagiriya (514B)". */
  location: string;
  /** Square picture in public/logos/clubs/. Clubs without one show only their name. */
  logo?: string;
}

// One club for each area, as given by the board. The board can correct a name
// or area in the dashboard. Saved events refer to the ids, so never reuse one.
export const DEFAULT_CLUBS: Club[] = [
  {
    id: 'club-01',
    name: 'War Lions Youth Club',
    location: 'Welikada East (514)',
    logo: '/logos/clubs/war-lions.png',
  },
  { id: 'club-02', name: 'Sithumina Youth Club', location: 'Welikada West (514A)' },
  {
    id: 'club-03',
    name: 'Rathu Tharu Youth Club',
    location: 'Rajagiriya (514B)',
    logo: '/logos/clubs/rathu-tharu.png',
  },
  { id: 'club-04', name: 'Super Rangers Youth Club', location: 'Obesekarapura (514C)' },
  {
    id: 'club-05',
    name: 'Lions Youth Club',
    location: 'Welikada North (514D)',
    logo: '/logos/clubs/bandaranayakapura-lions.png',
  },
  { id: 'club-06', name: 'Nim Nada Youth Club', location: 'Nugegoda (519)' },
  { id: 'club-07', name: 'Ever Forward Youth Club', location: 'Pagoda (519A)' },
  { id: 'club-08', name: 'Sanatha Youth Club', location: 'Nugegoda West (519B)' },
  { id: 'club-09', name: 'Rhythm Youth Club', location: 'Pagoda East (519C)' },
  { id: 'club-10', name: 'Vimala Youth Club', location: 'Nawala West (520)' },
  {
    id: 'club-11',
    name: 'Youth Force Youth Club',
    location: 'Koswatte (520A)',
    logo: '/logos/clubs/koswatte-youth-force.png',
  },
  { id: 'club-12', name: 'Navala Eksath Youth Club', location: 'Nawala East (520B)' },
  {
    id: 'club-13',
    name: 'Golden Youth Club',
    location: 'Ethul Kotte (521)',
    logo: '/logos/clubs/golden.png',
  },
  { id: 'club-14', name: 'Sitija Youth Club', location: 'Ethul Kotte West (521A)' },
  { id: 'club-15', name: 'Epitamulla Stars Youth Club', location: 'Pitakotte West (522)' },
  { id: 'club-16', name: 'Baddagana Youth Club', location: 'Pitakotte East (522A)' },
  { id: 'club-17', name: 'Sahastraa Youth Club', location: 'Pitakotte (522B)' },
  { id: 'club-18', name: 'Singha Youth Club', location: 'Gangodavila North (526)' },
  {
    id: 'club-19',
    name: 'Rush Youth Club',
    location: 'Gangodavila South (526A)',
    logo: '/logos/clubs/rush.png',
  },
  { id: 'club-20', name: 'Tempo Youth Club', location: 'Gangodavila East (526C)' },
];
