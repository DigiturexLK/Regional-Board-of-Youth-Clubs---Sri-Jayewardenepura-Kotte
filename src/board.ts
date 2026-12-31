// The Regional Board, as given by the board in December 2026.
// To change a member, edit the name, club or photo here.

export interface BoardMember {
  position: string;
  name: string;
  /** Id from shared/clubs.ts. The Secretary is a Youth Services Officer and has no club. */
  club?: string;
  /** Shown in place of a club. */
  note?: string;
  /** Square picture in public/board/. Without one the page shows an icon. */
  photo?: string;
}

export const BOARD: { title: string; members: BoardMember[] }[] = [
  {
    title: 'Executive Committee',
    members: [
      { position: 'President', name: 'H.A.G. Kalana Anupama', club: 'club-02', photo: 'president' },
      { position: 'Secretary', name: 'R.A.G. Alanakara', note: 'Youth Services Officer', photo: 'secretary' },
      { position: 'Treasurer', name: 'K.A. Kavindu Gayashan', club: 'club-11', photo: 'treasurer' },
      { position: 'Organizer', name: 'George Tharindu', club: 'club-05', photo: 'organizer' },
      { position: 'Vice President', name: 'W Oshada Vimukthi Gimhana', club: 'club-01', photo: 'vice-president' },
      { position: 'Vice Secretary', name: 'Moshani Hansanika', club: 'club-07', photo: 'vice-secretary' },
      { position: 'Assistant Organizer', name: 'H.A. Uththara Nilukshi Perera', club: 'club-13', photo: 'assistant-organizer' },
    ],
  },
  {
    title: 'Bureau secretaries',
    members: [
      { position: 'Sports Bureau Secretary', name: 'Umeshini Arul Prabagaran', club: 'club-05', photo: 'sports' },
      { position: 'Cultural Bureau Secretary', name: 'Kaveesha Diwyanjalee', club: 'club-05', photo: 'cultural' },
      { position: 'Entrepreneurship Bureau Secretary', name: 'Panadura Arachchige Indra Rashmika Perera', club: 'club-06', photo: 'entrepreneurship' },
      { position: 'Media and Information Bureau Secretary', name: 'D. Sahashra Sasith Dilanka Mahagama', club: 'club-20', photo: 'media' },
      { position: 'National Service Bureau Secretary', name: 'M.A.R.B. De Silva', club: 'club-10', photo: 'national-service' },
      { position: 'Education, Training, Employment, Guidance and Counselling Bureau Secretary', name: 'Tharindu Hemachandra', club: 'club-19', photo: 'education' },
      { position: 'Funds Bureau Secretary', name: 'Shadee Ahamed', club: 'club-03', photo: 'funds' },
      { position: 'Environmental Protection Bureau Secretary', name: 'Deyalage Chanuthi Nethara Perera', club: 'club-19', photo: 'environment' },
    ],
  },
  {
    title: 'Disciplinary Committee',
    members: [
      { position: 'Disciplinary Committee Member', name: 'Mahinsika Prabodani', club: 'club-13', photo: 'disciplinary-1' },
      { position: 'Disciplinary Committee Member', name: 'Weerawardhana Gamlathge Lasandi Maleeka Vihangani Dunuwila', club: 'club-13', photo: 'disciplinary-2' },
      { position: 'Disciplinary Committee Member', name: 'Helanka Dilan Cooray', club: 'club-11', photo: 'disciplinary-3' },
      { position: 'Disciplinary Committee Member', name: 'T.L. Vishmitha Gayashan', club: 'club-10', photo: 'disciplinary-4' },
      { position: 'Disciplinary Committee Member', name: 'Kawduwawe Palapolwattage Yasitha Lakshan Navod Siriwardana', club: 'club-19', photo: 'disciplinary-5' },
    ],
  },
  {
    title: 'Auditor',
    members: [
      { position: 'Auditor', name: 'Wellabada Hewage Don Pramod Methasara', club: 'club-04', photo: 'auditor' },
    ],
  },
];
