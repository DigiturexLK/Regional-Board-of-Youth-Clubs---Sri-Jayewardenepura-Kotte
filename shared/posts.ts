// The Blogs page: work by youth club members, posted by the board.

/** The Google Form where members send their work. While it is empty, the page says "Opening soon". */
export const SEND_WORK_URL = '';

export const POST_TYPES = ['Blog post', 'Poem', 'Art', 'Song'] as const;

export interface Post {
  id: string;
  title: string;
  type: (typeof POST_TYPES)[number];
  date: string;
  /** Left out for samples. */
  author?: string;
  clubId?: string;
  text?: string;
  /** Where to listen to the song, or more to read. */
  link?: string;
  /** Address of the picture. */
  picture?: string;
  /** Made up, to show how the page looks. */
  sample?: boolean;
}

/** Longest picture accepted, as base64 text. The dashboard shrinks pictures to fit. */
export const MAX_PICTURE_LENGTH = 700_000;

// Made-up posts. Delete them in the dashboard, or remove them here.
export const SAMPLE_POSTS: Post[] = [
  {
    id: 'sample-blog',
    title: 'What I learned from my first club event',
    type: 'Blog post',
    date: '2026-12-28',
    sample: true,
    text: `I joined the youth club because a friend asked me to come along. I thought I would sit at the back and watch.

By the end of the first meeting I was in charge of the drinks table. It sounds like a small job, but I had to count cups, ask three shops for help and find ice on a hot afternoon.

On the day, everything ran late and nobody minded. Neighbours who had never spoken to each other shared a bench. I went home tired and already thinking about the next one.

If you are not sure about joining, come to one meeting. Someone will hand you a job, and that is how it starts.`,
  },
  {
    id: 'sample-poem',
    title: 'Morning in Kotte',
    type: 'Poem',
    date: '2026-12-28',
    sample: true,
    text: `The lake wakes up before the road,
a heron writes its name in blue,
and someone sweeps the temple path
as if the day were something new.

We come with brooms, with paint, with songs,
with nothing much, with all we are,
and by the time the kettle sings
the smallest lane has travelled far.`,
  },
  {
    id: 'sample-art',
    title: 'Sunset on the water',
    type: 'Art',
    date: '2026-12-28',
    sample: true,
    picture: '/blogs/sample-art.svg',
    text: 'A digital drawing of a boat going home between the palm trees.',
  },
  {
    id: 'sample-song',
    title: 'Hands Together',
    type: 'Song',
    date: '2026-12-28',
    sample: true,
    text: `Verse
One small light at the end of the street,
two more join and we find the beat.

Chorus
Hands together, we carry the day,
hands together, we open the way.
Twenty clubs and a single sound,
lifting our town from the ground.`,
  },
];
