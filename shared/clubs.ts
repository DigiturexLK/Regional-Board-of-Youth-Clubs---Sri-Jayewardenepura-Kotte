export interface Club {
  id: string;
  name: string;
  /** Area name with its number, such as "Rajagiriya (514B)". */
  location: string;
  /** Path of a picture in public/. */
  logo?: string;
}

// One club for each area, as given by the board. The board can correct a name
// or area in the dashboard. Saved events refer to the ids, so never reuse one.
export const DEFAULT_CLUBS: Club[] = [
  { id: 'club-01', name: 'Ball Lions', location: 'Welikada East (514)' },
  { id: 'club-02', name: 'Situmina Youth Club', location: 'Welikada West (514A)' },
  { id: 'club-03', name: 'Ratu Taru Youth Club', location: 'Rajagiriya (514B)' },
  { id: 'club-04', name: 'Super Rangers', location: 'Obesekarapura (514C)' },
  {
    id: 'club-05',
    name: 'Bandaranayakapura Lions Youth Club',
    location: 'Welikada North (514D)',
    logo: '/logos/clubs/bandaranayakapura-lions.png',
  },
  { id: 'club-06', name: 'Neem Nad', location: 'Nugegoda (519)' },
  { id: 'club-07', name: 'Ever Forward', location: 'Pagoda (519A)' },
  { id: 'club-08', name: 'Sanath', location: 'Nugegoda West (519B)' },
  { id: 'club-09', name: 'Rhythm', location: 'Pagoda East (519C)' },
  { id: 'club-10', name: 'Vimal', location: 'Nawala West (520)' },
  { id: 'club-11', name: 'Youth Force', location: 'Koswatte (520A)' },
  { id: 'club-12', name: 'Navala Exat', location: 'Nawala East (520B)' },
  { id: 'club-13', name: 'Golden', location: 'Ethul Kotte (521)' },
  { id: 'club-14', name: 'Sitij', location: 'Ethul Kotte West (521A)' },
  { id: 'club-15', name: 'Epitamulla Stars', location: 'Pitakotte West (522)' },
  { id: 'club-16', name: 'Beddagana', location: 'Pitakotte East (522A)' },
  { id: 'club-17', name: 'Sahastra', location: 'Pitakotte (522B)' },
  { id: 'club-18', name: 'Singh', location: 'Gangodavila North (526)' },
  { id: 'club-19', name: 'Rush', location: 'Gangodavila South (526A)' },
  { id: 'club-20', name: 'Tempo', location: 'Gangodavila East (526C)' },
];
