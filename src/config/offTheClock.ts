export type OffClockId = 'reading' | 'music' | 'sports' | 'nerdery';

export interface OffClockBase {
  id: OffClockId;
  filename: string;
  ext: string;
  accent: string;
  teaser: string;
}

export interface ReadingData extends OffClockBase {
  id: 'reading';
  currentRead: string;
  favourites: string[];
  pubooksUrl: string;
}

export interface MusicData extends OffClockBase {
  id: 'music';
  tracks: { artist: string; track: string; embedUrl: string }[];
}

export interface SportsData extends OffClockBase {
  id: 'sports';
  entries: { team: string; league: string; note: string }[];
}

export interface NerderyData extends OffClockBase {
  id: 'nerdery';
  logs: { timestamp: string; line: string }[];
}

export type OffClockItem = ReadingData | MusicData | SportsData | NerderyData;

export const OFF_THE_CLOCK_ITEMS: OffClockItem[] = [
  {
    id: 'reading',
    filename: 'Reading.md',
    ext: '.md',
    accent: '#4DA1FF',
    teaser: 'Chain-Gang All-Stars & 5 favourites.',
    currentRead: 'Chain-Gang All-Stars — Nana Kwame Adjei-Brenyah',
    favourites: [
      'Spring Snow — Yukio Mishima',
      'Lud-in-the-Mist — Hope Mirrlees',
      'When Breath Becomes Air — Paul Kalanithi',
      'The Kite Runner — Khaled Hosseini',
      'The Nights Are Quiet in Tehran — Shida Bazyar',
    ],
    pubooksUrl: 'https://pubooks.vercel.app',
  },
  {
    id: 'music',
    filename: 'Music.m4a',
    ext: '.m4a',
    accent: '#E35336',
    teaser: 'Bright Eyes, Kendrick, Swift & Radiohead.',
    tracks: [
      {
        artist: 'Bright Eyes',
        track: 'Train Under Water',
        embedUrl: 'https://open.spotify.com/embed/track/53xT3Xz2s37pS7BvW80j9t?utm_source=generator',
      },
      {
        artist: 'Kendrick Lamar',
        track: "Wesley's Theory",
        embedUrl: 'https://open.spotify.com/embed/track/7Ks4VCY1wFebnOdJrM13t6?utm_source=generator',
      },
      {
        artist: 'Taylor Swift',
        track: 'Enchanted',
        embedUrl: 'https://open.spotify.com/embed/track/3IEoILmVM9SgpT2X8Tpe0h?utm_source=generator',
      },
      {
        artist: 'Radiohead',
        track: 'Fake Plastic Trees',
        embedUrl: 'https://open.spotify.com/embed/track/73CKjW3vsabRgl3njUNoHM?utm_source=generator',
      },
    ],
  },
  {
    id: 'sports',
    filename: 'Sports.txt',
    ext: '.txt',
    accent: '#F2B93B',
    teaser: 'Golden State Warriors & Man Utd.',
    entries: [
      {
        team: 'Golden State Warriors',
        league: 'NBA',
        note: 'When Steph Curry finally won Finals MVP in 2022.',
      },
      {
        team: 'Manchester United',
        league: 'Football',
        note: 'Winning the Europa League in 2017 under José Mourinho.',
      },
    ],
  },
  {
    id: 'nerdery',
    filename: 'Nerdery.log',
    ext: '.log',
    accent: '#4DA1FF',
    teaser: 'Spiders, Hufflepuff & comic lore.',
    logs: [
      { timestamp: '[09:32:01]', line: 'INIT nerdery.log — loading verified facts...' },
      { timestamp: '[09:32:02]', line: 'EVENT: May have gotten bit by multiple spiders on purpose.' },
      { timestamp: '[09:32:03]', line: 'HOUSE: Definitely a Hufflepuff (taken many quizzes that prove so).' },
      { timestamp: '[09:32:04]', line: 'LORE: Spider-Man, Superman, and Marvel.' },
    ],
  },
];
