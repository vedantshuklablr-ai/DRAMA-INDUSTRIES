import { TitleItem } from '@/types';

export interface MarvelUniverseTitle extends TitleItem {
  marvelDetails: {
    universe: 'MCU' | 'Fox X-Men' | 'Spider-Man' | 'Venom-verse' | 'Fantastic Four' | 'Animated' | 'Legacy';
    phase?: string;
    chronologicalOrder: number;
    theatricalOrder: number;
    mainCharacters: string[];
  };
}

export const MARVEL_CATALOGUE: MarvelUniverseTitle[] = [
  // 1. Blade (1998) - Legacy
  {
    id: 'marvel-blade-1998',
    title: 'Blade',
    tagline: 'Part Man. Part Vampire. All Hero.',
    synopsis: 'A half-vampire, half-mortal man becomes a protector of the human race while slaying an evil army of vampires led by the bloodthirsty Deacon Frost.',
    type: 'MOVIES',
    industry: 'MARVEL',
    posterUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 1998,
    releaseDate: '1998-08-21',
    rating: 7.1,
    voteCount: 9500,
    runtime: 120,
    genres: ['Action', 'Horror', 'Sci-Fi'],
    languages: ['English'],
    directors: ['Stephen Norrington'],
    cast: [
      { name: 'Wesley Snipes', character: 'Eric Brooks / Blade' },
      { name: 'Stephen Dorff', character: 'Deacon Frost' },
      { name: 'Kris Kristofferson', character: 'Abraham Whistler' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/kaU2QO528MM',
    ottAvailability: [
      { platform: 'Amazon Prime Video', url: 'https://www.primevideo.com', type: 'rent', region: 'India' }
    ],
    marvelDetails: {
      universe: 'Legacy',
      chronologicalOrder: 1,
      theatricalOrder: 1,
      mainCharacters: ['Blade']
    }
  },

  // 2. X-Men (2000) - Fox X-Men
  {
    id: 'marvel-x-men-2000',
    title: 'X-Men',
    tagline: 'Evolution begins.',
    synopsis: 'In a world where mutants exist and are discriminated against, two groups form: the peaceful X-Men led by Professor Charles Xavier, and the radical Brotherhood of Mutants led by Magneto.',
    type: 'MOVIES',
    industry: 'MARVEL',
    posterUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2000,
    releaseDate: '2000-07-14',
    rating: 7.4,
    voteCount: 16000,
    runtime: 104,
    genres: ['Action', 'Sci-Fi', 'Adventure'],
    languages: ['English'],
    directors: ['Bryan Singer'],
    cast: [
      { name: 'Hugh Jackman', character: 'Logan / Wolverine' },
      { name: 'Patrick Stewart', character: 'Charles Xavier' },
      { name: 'Ian McKellen', character: 'Magneto' },
      { name: 'Halle Berry', character: 'Ororo Munroe / Storm' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/VNxwlx6etXI',
    ottAvailability: [
      { platform: 'JioHotstar', url: 'https://www.hotstar.com', type: 'subscription', region: 'India' }
    ],
    marvelDetails: {
      universe: 'Fox X-Men',
      chronologicalOrder: 5,
      theatricalOrder: 2,
      mainCharacters: ['Wolverine', 'Professor X', 'Magneto', 'Cyclops', 'Storm', 'Rogue']
    }
  },

  // 3. Spider-Man (2002) - Sam Raimi Spider-Man
  {
    id: 'marvel-spiderman-2002',
    title: 'Spider-Man',
    tagline: 'With great power comes great responsibility.',
    synopsis: 'After being bitten by a genetically altered spider, high school student Peter Parker gains superhuman strength and spider-like abilities, which he must use to battle the villainous Green Goblin.',
    type: 'MOVIES',
    industry: 'MARVEL',
    posterUrl: 'https://images.unsplash.com/photo-1604200213928-ba3cf4fc8436?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2002,
    releaseDate: '2002-05-03',
    rating: 7.4,
    voteCount: 22000,
    runtime: 121,
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    languages: ['English', 'Hindi'],
    directors: ['Sam Raimi'],
    cast: [
      { name: 'Tobey Maguire', character: 'Peter Parker / Spider-Man' },
      { name: 'Willem Dafoe', character: 'Norman Osborn / Green Goblin' },
      { name: 'Kirsten Dunst', character: 'Mary Jane Watson' },
      { name: 'James Franco', character: 'Harry Osborn' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/t06RUxPbp_c',
    ottAvailability: [
      { platform: 'Netflix', url: 'https://www.netflix.com', type: 'subscription', region: 'India' },
      { platform: 'Sony LIV', url: 'https://www.sonyliv.com', type: 'subscription', region: 'India' }
    ],
    marvelDetails: {
      universe: 'Spider-Man',
      chronologicalOrder: 2,
      theatricalOrder: 3,
      mainCharacters: ['Spider-Man', 'Green Goblin']
    }
  },

  // 4. Fantastic Four (2005)
  {
    id: 'marvel-fantastic-four-2005',
    title: 'Fantastic Four',
    tagline: '4 times the action. 4 times the excitement.',
    synopsis: 'A group of four astronauts gain extraordinary superpowers after a cosmic radiation exposure and must use them to stop the treacherous Doctor Doom.',
    type: 'MOVIES',
    industry: 'MARVEL',
    posterUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2005,
    releaseDate: '2005-07-08',
    rating: 5.7,
    voteCount: 9200,
    runtime: 106,
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    languages: ['English'],
    directors: ['Tim Story'],
    cast: [
      { name: 'Ioan Gruffudd', character: 'Reed Richards / Mr. Fantastic' },
      { name: 'Jessica Alba', character: 'Sue Storm / Invisible Woman' },
      { name: 'Chris Evans', character: 'Johnny Storm / Human Torch' },
      { name: 'Michael Chiklis', character: 'Ben Grimm / The Thing' },
      { name: 'Julian McMahon', character: 'Victor Von Doom' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/zHkE_s2l96M',
    ottAvailability: [
      { platform: 'JioHotstar', url: 'https://www.hotstar.com', type: 'subscription', region: 'India' }
    ],
    marvelDetails: {
      universe: 'Fantastic Four',
      chronologicalOrder: 4,
      theatricalOrder: 4,
      mainCharacters: ['Mr. Fantastic', 'Human Torch', 'Invisible Woman', 'The Thing', 'Doctor Doom']
    }
  },

  // 5. Captain America: The First Avenger (1942 in chronology) - MCU
  {
    id: 'mcu-captain-america-1',
    title: 'Captain America: The First Avenger',
    tagline: 'When patriots become heroes.',
    synopsis: 'Steve Rogers, a rejected military soldier, transforms into Captain America after taking a dose of a Super-Soldier serum. But being Captain America comes at a price as he attempts to take down Red Skull and HYDRA.',
    type: 'MOVIES',
    industry: 'MARVEL',
    posterUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2011,
    releaseDate: '2011-07-22',
    rating: 6.9,
    voteCount: 19000,
    runtime: 124,
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    languages: ['English', 'Hindi'],
    directors: ['Joe Johnston'],
    cast: [
      { name: 'Chris Evans', character: 'Steve Rogers / Captain America' },
      { name: 'Hayley Atwell', character: 'Peggy Carter' },
      { name: 'Hugo Weaving', character: 'Johann Schmidt / Red Skull' },
      { name: 'Sebastian Stan', character: 'Bucky Barnes' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/JerVrbLldXw',
    ottAvailability: [
      { platform: 'JioHotstar', url: 'https://www.hotstar.com', type: 'subscription', region: 'India' }
    ],
    marvelDetails: {
      universe: 'MCU',
      phase: 'Phase 1',
      chronologicalOrder: 1, // Earliest in chronological MCU history (WWII)
      theatricalOrder: 5,
      mainCharacters: ['Captain America', 'Peggy Carter', 'Bucky Barnes']
    }
  },

  // 6. Captain Marvel (1995 in chronology) - MCU
  {
    id: 'mcu-captain-marvel',
    title: 'Captain Marvel',
    tagline: 'Discover what makes her a hero.',
    synopsis: 'Carol Danvers becomes one of the universe\'s most powerful heroes when Earth is caught in the middle of a galactic war between two alien races in 1995.',
    type: 'MOVIES',
    industry: 'MARVEL',
    posterUrl: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2019,
    releaseDate: '2019-03-08',
    rating: 6.8,
    voteCount: 18000,
    runtime: 124,
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    languages: ['English', 'Hindi'],
    directors: ['Anna Boden', 'Ryan Fleck'],
    cast: [
      { name: 'Brie Larson', character: 'Carol Danvers / Captain Marvel' },
      { name: 'Samuel L. Jackson', character: 'Nick Fury' },
      { name: 'Ben Mendelsohn', character: 'Talos' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/Z1BCujX3pw8',
    ottAvailability: [
      { platform: 'JioHotstar', url: 'https://www.hotstar.com', type: 'subscription', region: 'India' }
    ],
    marvelDetails: {
      universe: 'MCU',
      phase: 'Phase 3',
      chronologicalOrder: 2,
      theatricalOrder: 21,
      mainCharacters: ['Captain Marvel', 'Nick Fury']
    }
  },

  // 7. Iron Man (2008) - MCU
  {
    id: 'mcu-iron-man',
    title: 'Iron Man',
    tagline: 'Heroes aren\'t born. They\'re built.',
    synopsis: 'After being held captive in an Afghan cave, billionaire engineer Tony Stark creates a unique weaponized suit of armor to fight evil and becomes the armored superhero known as Iron Man.',
    type: 'MOVIES',
    industry: 'MARVEL',
    posterUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2008,
    releaseDate: '2008-05-02',
    rating: 7.9,
    voteCount: 26000,
    runtime: 126,
    genres: ['Action', 'Sci-Fi', 'Adventure'],
    languages: ['English', 'Hindi'],
    directors: ['Jon Favreau'],
    cast: [
      { name: 'Robert Downey Jr.', character: 'Tony Stark / Iron Man' },
      { name: 'Gwyneth Paltrow', character: 'Pepper Potts' },
      { name: 'Jeff Bridges', character: 'Obadiah Stane' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/8ugaeA-nMTc',
    ottAvailability: [
      { platform: 'JioHotstar', url: 'https://www.hotstar.com', type: 'subscription', region: 'India' }
    ],
    marvelDetails: {
      universe: 'MCU',
      phase: 'Phase 1',
      chronologicalOrder: 3,
      theatricalOrder: 6,
      mainCharacters: ['Iron Man']
    }
  },

  // 8. The Avengers (2012) - MCU
  {
    id: 'mcu-the-avengers',
    title: 'The Avengers',
    tagline: 'Earth\'s mightiest heroes assemble.',
    synopsis: 'Earth\'s mightiest heroes must come together and learn to fight as a team if they are going to stop the mischievous Loki and his alien army from enslaving humanity.',
    type: 'MOVIES',
    industry: 'MARVEL',
    posterUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2012,
    releaseDate: '2012-05-04',
    rating: 8.0,
    voteCount: 30000,
    runtime: 143,
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    languages: ['English', 'Hindi', 'Tamil', 'Telugu'],
    directors: ['Joss Whedon'],
    cast: [
      { name: 'Robert Downey Jr.', character: 'Iron Man' },
      { name: 'Chris Evans', character: 'Captain America' },
      { name: 'Mark Ruffalo', character: 'Hulk' },
      { name: 'Chris Hemsworth', character: 'Thor' },
      { name: 'Scarlett Johansson', character: 'Black Widow' },
      { name: 'Tom Hiddleston', character: 'Loki' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/eOrNdBpGMv8',
    ottAvailability: [
      { platform: 'JioHotstar', url: 'https://www.hotstar.com', type: 'subscription', region: 'India' }
    ],
    marvelDetails: {
      universe: 'MCU',
      phase: 'Phase 1',
      chronologicalOrder: 6,
      theatricalOrder: 7,
      mainCharacters: ['Iron Man', 'Captain America', 'Thor', 'Hulk', 'Loki']
    }
  },

  // 9. Logan (2017) - Wolverine / Fox X-Men
  {
    id: 'marvel-logan-2017',
    title: 'Logan',
    tagline: 'His time has come.',
    synopsis: 'In the near future, a weary Logan cares for an ailing Professor X in a hideout on the Mexican border. But Logan\'s attempts to hide from the world and his legacy are upended when a young mutant arrives, being pursued by dark forces.',
    type: 'MOVIES',
    industry: 'MARVEL',
    posterUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2017,
    releaseDate: '2017-03-03',
    rating: 8.1,
    voteCount: 27000,
    runtime: 137,
    genres: ['Action', 'Drama', 'Sci-Fi'],
    languages: ['English', 'Hindi'],
    directors: ['James Mangold'],
    cast: [
      { name: 'Hugh Jackman', character: 'Logan / Wolverine' },
      { name: 'Patrick Stewart', character: 'Charles Xavier' },
      { name: 'Dafne Keen', character: 'Laura / X-23' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/Div0iP65aZo',
    ottAvailability: [
      { platform: 'JioHotstar', url: 'https://www.hotstar.com', type: 'subscription', region: 'India' }
    ],
    marvelDetails: {
      universe: 'Fox X-Men',
      chronologicalOrder: 15,
      theatricalOrder: 14,
      mainCharacters: ['Wolverine', 'Professor X', 'X-23']
    }
  },

  // 10. Venom (2018) - Venom-verse
  {
    id: 'marvel-venom-2018',
    title: 'Venom',
    tagline: 'The world has enough superheroes.',
    synopsis: 'A failed reporter is bonded to an alien entity, one of many symbiotes who have invaded Earth. But the symbiote takes a liking to Earth and decides to protect it.',
    type: 'MOVIES',
    industry: 'MARVEL',
    posterUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2018,
    releaseDate: '2018-10-05',
    rating: 6.7,
    voteCount: 17500,
    runtime: 112,
    genres: ['Action', 'Sci-Fi'],
    languages: ['English', 'Hindi'],
    directors: ['Ruben Fleischer'],
    cast: [
      { name: 'Tom Hardy', character: 'Eddie Brock / Venom' },
      { name: 'Michelle Williams', character: 'Anne Weying' },
      { name: 'Riz Ahmed', character: 'Carlton Drake / Riot' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/u9Mv98Gr5pY',
    ottAvailability: [
      { platform: 'Netflix', url: 'https://www.netflix.com', type: 'subscription', region: 'India' },
      { platform: 'Sony LIV', url: 'https://www.sonyliv.com', type: 'subscription', region: 'India' }
    ],
    marvelDetails: {
      universe: 'Venom-verse',
      chronologicalOrder: 18,
      theatricalOrder: 17,
      mainCharacters: ['Venom']
    }
  },

  // 11. Avengers: Infinity War (2018) - MCU
  {
    id: 'mcu-infinity-war',
    title: 'Avengers: Infinity War',
    tagline: 'An entire universe. Once and for all.',
    synopsis: 'The Avengers and their allies must be willing to sacrifice all in an attempt to defeat the powerful Thanos before his blitz of devastation and ruin puts an end to the universe.',
    type: 'MOVIES',
    industry: 'MARVEL',
    posterUrl: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2018,
    releaseDate: '2018-04-27',
    rating: 8.4,
    voteCount: 29000,
    runtime: 149,
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    languages: ['English', 'Hindi', 'Tamil', 'Telugu'],
    directors: ['Anthony Russo', 'Joe Russo'],
    cast: [
      { name: 'Robert Downey Jr.', character: 'Iron Man' },
      { name: 'Chris Hemsworth', character: 'Thor' },
      { name: 'Mark Ruffalo', character: 'Hulk' },
      { name: 'Chris Evans', character: 'Captain America' },
      { name: 'Josh Brolin', character: 'Thanos' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/6ZfuNTqbHE8',
    ottAvailability: [
      { platform: 'JioHotstar', url: 'https://www.hotstar.com', type: 'subscription', region: 'India' }
    ],
    marvelDetails: {
      universe: 'MCU',
      phase: 'Phase 3',
      chronologicalOrder: 22,
      theatricalOrder: 19,
      mainCharacters: ['Thanos', 'Iron Man', 'Thor', 'Captain America', 'Doctor Strange']
    }
  },

  // 12. Spider-Man: No Way Home (2021) - MCU & Multiverse
  {
    id: 'mcu-spiderman-no-way-home',
    title: 'Spider-Man: No Way Home',
    tagline: 'The multiverse unleashed.',
    synopsis: 'With Spider-Man\'s identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear, forcing Peter to discover what it truly means to be Spider-Man.',
    type: 'MOVIES',
    industry: 'MARVEL',
    posterUrl: 'https://images.unsplash.com/photo-1604200213928-ba3cf4fc8436?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2021,
    releaseDate: '2021-12-17',
    rating: 8.2,
    voteCount: 31000,
    runtime: 148,
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    languages: ['English', 'Hindi', 'Tamil', 'Telugu'],
    directors: ['Jon Watts'],
    cast: [
      { name: 'Tom Holland', character: 'Peter Parker / Spider-Man' },
      { name: 'Zendaya', character: 'MJ' },
      { name: 'Benedict Cumberbatch', character: 'Doctor Strange' },
      { name: 'Tobey Maguire', character: 'Peter Parker / Spider-Man (Earth-96283)' },
      { name: 'Andrew Garfield', character: 'Peter Parker / Spider-Man (Earth-120703)' },
      { name: 'Willem Dafoe', character: 'Green Goblin' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/JfVOs4VSpmA',
    ottAvailability: [
      { platform: 'Netflix', url: 'https://www.netflix.com', type: 'subscription', region: 'India' },
      { platform: 'Sony LIV', url: 'https://www.sonyliv.com', type: 'subscription', region: 'India' }
    ],
    marvelDetails: {
      universe: 'MCU',
      phase: 'Phase 4',
      chronologicalOrder: 27,
      theatricalOrder: 27,
      mainCharacters: ['Spider-Man', 'Doctor Strange', 'Green Goblin', 'Doc Ock']
    }
  }
];
