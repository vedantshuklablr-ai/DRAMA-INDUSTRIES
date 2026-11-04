import { TitleItem } from '@/types';

export const TITLES_CATALOGUE: TitleItem[] = [
  // --- MARVEL UNIVERSE ---
  {
    id: 'mcu-avengers-endgame',
    title: 'Avengers: Endgame',
    tagline: 'Part of the journey is the end.',
    synopsis: 'After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos\' actions and restore balance to the universe.',
    type: 'MOVIES',
    industry: 'MARVEL',
    posterUrl: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2019,
    releaseDate: '2019-04-26',
    rating: 8.4,
    voteCount: 24500,
    runtime: 181,
    genres: ['Action', 'Sci-Fi', 'Adventure', 'Drama'],
    languages: ['English', 'Hindi', 'Tamil', 'Telugu'],
    directors: ['Anthony Russo', 'Joe Russo'],
    cast: [
      { name: 'Robert Downey Jr.', character: 'Tony Stark / Iron Man' },
      { name: 'Chris Evans', character: 'Steve Rogers / Captain America' },
      { name: 'Chris Hemsworth', character: 'Thor' },
      { name: 'Mark Ruffalo', character: 'Bruce Banner / Hulk' },
      { name: 'Scarlett Johansson', character: 'Natasha Romanoff / Black Widow' },
      { name: 'Jeremy Renner', character: 'Clint Barton / Hawkeye' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/TcMBFSGVi1c',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    ottAvailability: [
      { platform: 'JioHotstar', url: 'https://www.hotstar.com', type: 'subscription', region: 'India' }
    ],
    isFeatured: true,
    isTrending: true,
    isTopRated: true,
    marvelDetails: {
      phase: 'Phase 3',
      universe: 'MCU',
      chronologicalOrder: 23,
      theatricalOrder: 22,
      mainCharacters: ['Iron Man', 'Captain America', 'Thor', 'Thanos', 'Hulk']
    }
  },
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
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    ottAvailability: [
      { platform: 'JioHotstar', url: 'https://www.hotstar.com', type: 'subscription', region: 'India' }
    ],
    isTopRated: true,
    marvelDetails: {
      phase: 'Phase 1',
      universe: 'MCU',
      chronologicalOrder: 3,
      theatricalOrder: 1,
      mainCharacters: ['Iron Man']
    }
  },
  {
    id: 'mcu-deadpool-wolverine',
    title: 'Deadpool & Wolverine',
    tagline: 'Come together.',
    synopsis: 'A listless Wade Wilson toils away in civilian life with his days as the morally flexible mercenary Deadpool behind him. But when his homeworld faces an existential threat, Wade must reluctantly suit-up again with an even more reluctant Wolverine.',
    type: 'MOVIES',
    industry: 'MARVEL',
    posterUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2024,
    releaseDate: '2024-07-26',
    rating: 8.0,
    voteCount: 14000,
    runtime: 128,
    genres: ['Action', 'Comedy', 'Sci-Fi'],
    languages: ['English', 'Hindi', 'Tamil', 'Telugu'],
    directors: ['Shawn Levy'],
    cast: [
      { name: 'Ryan Reynolds', character: 'Wade Wilson / Deadpool' },
      { name: 'Hugh Jackman', character: 'Logan / Wolverine' },
      { name: 'Emma Corrin', character: 'Cassandra Nova' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/73_1biulkYk',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    ottAvailability: [
      { platform: 'JioHotstar', url: 'https://www.hotstar.com', type: 'subscription', region: 'India' }
    ],
    isTrending: true,
    isRecentlyAdded: true,
    marvelDetails: {
      phase: 'Phase 5',
      universe: 'MCU',
      chronologicalOrder: 34,
      theatricalOrder: 34,
      mainCharacters: ['Deadpool', 'Wolverine']
    }
  },
  {
    id: 'xmen-days-of-future-past',
    title: 'X-Men: Days of Future Past',
    tagline: 'To save the future, they must alter the past.',
    synopsis: 'The ultimate X-Men ensemble fights a war for the survival of the species across two time periods. The characters from the original X-Men film trilogy join forces with their younger selves in an epic battle that must change the past.',
    type: 'MOVIES',
    industry: 'MARVEL',
    posterUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2014,
    releaseDate: '2014-05-23',
    rating: 7.9,
    voteCount: 18000,
    runtime: 132,
    genres: ['Action', 'Sci-Fi', 'Thriller'],
    languages: ['English', 'Hindi'],
    directors: ['Bryan Singer'],
    cast: [
      { name: 'Hugh Jackman', character: 'Logan / Wolverine' },
      { name: 'James McAvoy', character: 'Charles Xavier (Young)' },
      { name: 'Michael Fassbender', character: 'Erik Lehnsherr / Magneto (Young)' },
      { name: 'Patrick Stewart', character: 'Professor X' },
      { name: 'Ian McKellen', character: 'Magneto' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/pK2zYHWDZKo',
    ottAvailability: [
      { platform: 'JioHotstar', url: 'https://www.hotstar.com', type: 'subscription', region: 'India' }
    ],
    marvelDetails: {
      universe: 'Fox X-Men',
      chronologicalOrder: 7,
      theatricalOrder: 7,
      mainCharacters: ['Wolverine', 'Professor X', 'Magneto', 'Mystique']
    }
  },
  {
    id: 'spider-man-across-spider-verse',
    title: 'Spider-Man: Across the Spider-Verse',
    tagline: 'It\'s how you wear the mask that matters.',
    synopsis: 'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence. When the heroes clash on how to handle a new threat, Miles must redefine what it means to be a hero.',
    type: 'MOVIES',
    industry: 'MARVEL',
    posterUrl: 'https://images.unsplash.com/photo-1604200213928-ba3cf4fc8436?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2023,
    releaseDate: '2023-06-02',
    rating: 8.7,
    voteCount: 19500,
    runtime: 140,
    genres: ['Animation', 'Action', 'Adventure', 'Sci-Fi'],
    languages: ['English', 'Hindi', 'Tamil', 'Telugu'],
    directors: ['Joaquim Dos Santos', 'Kemp Powers', 'Justin K. Thompson'],
    cast: [
      { name: 'Shameik Moore', character: 'Miles Morales / Spider-Man' },
      { name: 'Hailee Steinfeld', character: 'Gwen Stacy / Spider-Woman' },
      { name: 'Oscar Isaac', character: 'Miguel O\'Hara / Spider-Man 2099' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/cqGjhVJWtEg',
    ottAvailability: [
      { platform: 'Netflix', url: 'https://www.netflix.com', type: 'subscription', region: 'India' }
    ],
    isTopRated: true,
    marvelDetails: {
      universe: 'Spider-Man',
      chronologicalOrder: 1,
      theatricalOrder: 2,
      mainCharacters: ['Miles Morales', 'Gwen Stacy', 'Spider-Man 2099']
    }
  },

  // --- HOLLYWOOD HITS ---
  {
    id: 'hollywood-oppenheimer',
    title: 'Oppenheimer',
    tagline: 'The world forever changes.',
    synopsis: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II, examining the complex scientific and moral dilemmas that shaped modern history.',
    type: 'MOVIES',
    industry: 'HOLLYWOOD',
    posterUrl: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2023,
    releaseDate: '2023-07-21',
    rating: 8.9,
    voteCount: 28000,
    runtime: 180,
    genres: ['Biography', 'Drama', 'History'],
    languages: ['English', 'Hindi'],
    directors: ['Christopher Nolan'],
    cast: [
      { name: 'Cillian Murphy', character: 'J. Robert Oppenheimer' },
      { name: 'Emily Blunt', character: 'Katherine Oppenheimer' },
      { name: 'Matt Damon', character: 'Leslie Groves' },
      { name: 'Robert Downey Jr.', character: 'Lewis Strauss' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/uYPbbksJxIg',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    ottAvailability: [
      { platform: 'Amazon Prime Video', url: 'https://www.primevideo.com', type: 'rent', region: 'India' },
      { platform: 'JioHotstar', url: 'https://www.hotstar.com', type: 'subscription', region: 'India' }
    ],
    isFeatured: true,
    isTopRated: true,
    isTrending: true
  },
  {
    id: 'hollywood-interstellar',
    title: 'Interstellar',
    tagline: 'Mankind was born on Earth. It was never meant to die here.',
    synopsis: 'When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft along with a team of researchers to find a new planet for humans.',
    type: 'MOVIES',
    industry: 'HOLLYWOOD',
    posterUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2014,
    releaseDate: '2014-11-07',
    rating: 8.7,
    voteCount: 35000,
    runtime: 169,
    genres: ['Adventure', 'Drama', 'Sci-Fi'],
    languages: ['English', 'Hindi'],
    directors: ['Christopher Nolan'],
    cast: [
      { name: 'Matthew McConaughey', character: 'Cooper' },
      { name: 'Anne Hathaway', character: 'Brand' },
      { name: 'Jessica Chastain', character: 'Murph' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    ottAvailability: [
      { platform: 'Amazon Prime Video', url: 'https://www.primevideo.com', type: 'subscription', region: 'India' },
      { platform: 'Netflix', url: 'https://www.netflix.com', type: 'subscription', region: 'India' }
    ],
    isTopRated: true
  },
  {
    id: 'hollywood-dune-part-two',
    title: 'Dune: Part Two',
    tagline: 'Long live the fighters.',
    synopsis: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the known universe, he endeavors to prevent a terrible future only he can foresee.',
    type: 'MOVIES',
    industry: 'HOLLYWOOD',
    posterUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2024,
    releaseDate: '2024-03-01',
    rating: 8.6,
    voteCount: 22000,
    runtime: 166,
    genres: ['Action', 'Adventure', 'Drama', 'Sci-Fi'],
    languages: ['English', 'Hindi', 'Tamil', 'Telugu'],
    directors: ['Denis Villeneuve'],
    cast: [
      { name: 'Timothée Chalamet', character: 'Paul Atreides' },
      { name: 'Zendaya', character: 'Chani' },
      { name: 'Rebecca Ferguson', character: 'Lady Jessica' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/Way9Dexny3w',
    ottAvailability: [
      { platform: 'JioHotstar', url: 'https://www.hotstar.com', type: 'subscription', region: 'India' }
    ],
    isTrending: true,
    isRecentlyAdded: true
  },
  {
    id: 'hollywood-the-dark-knight',
    title: 'The Dark Knight',
    tagline: 'Why so serious?',
    synopsis: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    type: 'MOVIES',
    industry: 'HOLLYWOOD',
    posterUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2008,
    releaseDate: '2008-07-18',
    rating: 9.0,
    voteCount: 42000,
    runtime: 152,
    genres: ['Action', 'Crime', 'Drama'],
    languages: ['English', 'Hindi'],
    directors: ['Christopher Nolan'],
    cast: [
      { name: 'Christian Bale', character: 'Bruce Wayne / Batman' },
      { name: 'Heath Ledger', character: 'Joker' },
      { name: 'Aaron Eckhart', character: 'Harvey Dent' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/EXeTwQWrcwY',
    ottAvailability: [
      { platform: 'Amazon Prime Video', url: 'https://www.primevideo.com', type: 'subscription', region: 'India' },
      { platform: 'Netflix', url: 'https://www.netflix.com', type: 'subscription', region: 'India' }
    ],
    isTopRated: true
  },

  // --- BOLLYWOOD HITS ---
  {
    id: 'bollywood-jawan',
    title: 'Jawan',
    tagline: 'Ready to sacrifice for justice.',
    synopsis: 'A high-octane action thriller which outlines the emotional journey of a man who is set out to rectify the wrongs in society, driven by a personal vendetta while keeping a promise made years ago.',
    type: 'MOVIES',
    industry: 'BOLLYWOOD',
    posterUrl: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2023,
    releaseDate: '2023-09-07',
    rating: 8.1,
    voteCount: 16500,
    runtime: 169,
    genres: ['Action', 'Thriller'],
    languages: ['Hindi', 'Tamil', 'Telugu'],
    directors: ['Atlee'],
    cast: [
      { name: 'Shah Rukh Khan', character: 'Vikram Rathore / Azad' },
      { name: 'Nayanthara', character: 'Narmada Rai' },
      { name: 'Vijay Sethupathi', character: 'Kale Gaikwad' },
      { name: 'Deepika Padukone', character: 'Aishwarya Rathore' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/MWOlnZSnXJo',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    ottAvailability: [
      { platform: 'Netflix', url: 'https://www.netflix.com', type: 'subscription', region: 'India' }
    ],
    isTrending: true,
    isFeatured: true
  },
  {
    id: 'bollywood-12th-fail',
    title: '12th Fail',
    tagline: 'Restart.',
    synopsis: 'Inspired by real-life stories, this film depicts the extraordinary journey of Manoj Kumar Sharma, who rose from extreme poverty in Chambal to become an IPS officer, conquering insurmountable hurdles through sheer perseverance.',
    type: 'MOVIES',
    industry: 'BOLLYWOOD',
    posterUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2023,
    releaseDate: '2023-10-27',
    rating: 9.0,
    voteCount: 23000,
    runtime: 147,
    genres: ['Biography', 'Drama'],
    languages: ['Hindi', 'Tamil', 'Telugu', 'Kannada'],
    directors: ['Vidhu Vinod Chopra'],
    cast: [
      { name: 'Vikrant Massey', character: 'Manoj Kumar Sharma' },
      { name: 'Medha Shankr', character: 'Shraddha Joshi' },
      { name: 'Anant V Joshi', character: 'Pritam Pandey' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/we3f6MT_WLo',
    ottAvailability: [
      { platform: 'JioHotstar', url: 'https://www.hotstar.com', type: 'subscription', region: 'India' }
    ],
    isTopRated: true,
    isHiddenGem: true
  },
  {
    id: 'bollywood-stree-2',
    title: 'Stree 2',
    tagline: 'Sarkate ka aatank.',
    synopsis: 'After the events of Stree, the town of Chanderi faces a sinister new threat: a headless entity named Sarkata who begins abducting progressive women. The gang must unite once again to summon Stree to rescue their town.',
    type: 'MOVIES',
    industry: 'BOLLYWOOD',
    posterUrl: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2024,
    releaseDate: '2024-08-15',
    rating: 7.7,
    voteCount: 15000,
    runtime: 149,
    genres: ['Comedy', 'Horror'],
    languages: ['Hindi'],
    directors: ['Amar Kaushik'],
    cast: [
      { name: 'Rajkummar Rao', character: 'Vicky' },
      { name: 'Shraddha Kapoor', character: 'She (Stree)' },
      { name: 'Pankaj Tripathi', character: 'Rudra' },
      { name: 'Abhishek Banerjee', character: 'Jana' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/KVnhe347pLw',
    ottAvailability: [
      { platform: 'Amazon Prime Video', url: 'https://www.primevideo.com', type: 'subscription', region: 'India' }
    ],
    isTrending: true,
    isRecentlyAdded: true
  },
  {
    id: 'bollywood-3-idiots',
    title: '3 Idiots',
    tagline: 'Don\'t chase success. Chase excellence.',
    synopsis: 'Two friends embark on a quest for a lost buddy who inspired them to think differently, looking back on their days at India\'s premier engineering institute while challenging the rigid academic system.',
    type: 'MOVIES',
    industry: 'BOLLYWOOD',
    posterUrl: 'https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2009,
    releaseDate: '2009-12-25',
    rating: 8.5,
    voteCount: 38000,
    runtime: 170,
    genres: ['Comedy', 'Drama'],
    languages: ['Hindi'],
    directors: ['Rajkumar Hirani'],
    cast: [
      { name: 'Aamir Khan', character: 'Ranchhoddas Chanchad (Rancho)' },
      { name: 'R. Madhavan', character: 'Farhan Qureshi' },
      { name: 'Sharman Joshi', character: 'Raju Rastogi' },
      { name: 'Kareena Kapoor', character: 'Pia Sahastrabuddhe' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/K0eDlFX9GMc',
    ottAvailability: [
      { platform: 'Amazon Prime Video', url: 'https://www.primevideo.com', type: 'subscription', region: 'India' }
    ],
    isTopRated: true
  },

  // --- TOLLYWOOD HITS ---
  {
    id: 'tollywood-rrr',
    title: 'RRR (Rise Roar Revolt)',
    tagline: 'Fire and water unite.',
    synopsis: 'A fearless revolutionary and an officer in the British force, who decided to support the British Empire, become fast friends. But their loyalties are tested when the true identities and motives of both come to light.',
    type: 'MOVIES',
    industry: 'TOLLYWOOD',
    posterUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1533488765986-dfa2a9939acd?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2022,
    releaseDate: '2022-03-25',
    rating: 8.8,
    voteCount: 32000,
    runtime: 187,
    genres: ['Action', 'Drama', 'Epic'],
    languages: ['Telugu', 'Hindi', 'Tamil', 'Malayalam', 'Kannada'],
    directors: ['S. S. Rajamouli'],
    cast: [
      { name: 'N. T. Rama Rao Jr.', character: 'Komaram Bheem' },
      { name: 'Ram Charan', character: 'Alluri Sitarama Raju' },
      { name: 'Alia Bhatt', character: 'Sita' },
      { name: 'Ajay Devgn', character: 'Venkata Rama Raju' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/NgBoMJy386M',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    ottAvailability: [
      { platform: 'Netflix', url: 'https://www.netflix.com', type: 'subscription', region: 'India' },
      { platform: 'ZEE5', url: 'https://www.zee5.com', type: 'subscription', region: 'India' }
    ],
    isFeatured: true,
    isTrending: true,
    isTopRated: true
  },
  {
    id: 'tollywood-kalki-2898-ad',
    title: 'Kalki 2898 AD',
    tagline: 'The future of prophecy.',
    synopsis: 'Set in a post-apocalyptic world in the year 2898 AD, the film follows a select group on a mission to save the unborn child of a laboratory worker named Sum-80, believed to be the avatar Kalki, prophesied to end the age of darkness.',
    type: 'MOVIES',
    industry: 'TOLLYWOOD',
    posterUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2024,
    releaseDate: '2024-06-27',
    rating: 7.9,
    voteCount: 19000,
    runtime: 181,
    genres: ['Action', 'Sci-Fi', 'Mythology'],
    languages: ['Telugu', 'Hindi', 'Tamil', 'Malayalam'],
    directors: ['Nag Ashwin'],
    cast: [
      { name: 'Prabhas', character: 'Bhairava' },
      { name: 'Amitabh Bachchan', character: 'Ashwatthama' },
      { name: 'Kamal Haasan', character: 'Supreme Yaskin' },
      { name: 'Deepika Padukone', character: 'SUM-80' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/kQDd1AhGIHk',
    ottAvailability: [
      { platform: 'Netflix', url: 'https://www.netflix.com', type: 'subscription', region: 'India' },
      { platform: 'Amazon Prime Video', url: 'https://www.primevideo.com', type: 'subscription', region: 'India' }
    ],
    isTrending: true,
    isRecentlyAdded: true
  },
  {
    id: 'tollywood-baahubali-2',
    title: 'Baahubali 2: The Conclusion',
    tagline: 'The boy becomes king.',
    synopsis: 'When Shiva, the son of Bahubali, learns about his heritage, he begins to look for answers. His story is juxtaposed with past events that unfolded in the Mahishmati Kingdom and why Kattappa killed Baahubali.',
    type: 'MOVIES',
    industry: 'TOLLYWOOD',
    posterUrl: 'https://images.unsplash.com/photo-1533488765986-dfa2a9939acd?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2017,
    releaseDate: '2017-04-28',
    rating: 8.7,
    voteCount: 30000,
    runtime: 167,
    genres: ['Action', 'Drama', 'Fantasy'],
    languages: ['Telugu', 'Hindi', 'Tamil', 'Malayalam'],
    directors: ['S. S. Rajamouli'],
    cast: [
      { name: 'Prabhas', character: 'Amarendra Baahubali / Mahendra Baahubali' },
      { name: 'Rana Daggubati', character: 'Bhallaladeva' },
      { name: 'Anushka Shetty', character: 'Devasena' },
      { name: 'Sathyaraj', character: 'Kattappa' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/qD-6d8Wo3do',
    ottAvailability: [
      { platform: 'JioHotstar', url: 'https://www.hotstar.com', type: 'subscription', region: 'India' },
      { platform: 'Sony LIV', url: 'https://www.sonyliv.com', type: 'subscription', region: 'India' }
    ],
    isTopRated: true
  },
  {
    id: 'tollywood-pushpa-the-rule',
    title: 'Pushpa 2: The Rule',
    tagline: 'Rule the wilderness.',
    synopsis: 'Pushpa Raj escalates his red sandalwood smuggling syndicate while evading the ruthless IPS officer Bhanwar Singh Shekhawat in an escalating clash of egos, raw power and primal authority.',
    type: 'MOVIES',
    industry: 'TOLLYWOOD',
    posterUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2024,
    releaseDate: '2024-12-05',
    rating: 8.2,
    voteCount: 17000,
    runtime: 190,
    genres: ['Action', 'Crime', 'Drama'],
    languages: ['Telugu', 'Hindi', 'Tamil', 'Malayalam', 'Kannada'],
    directors: ['Sukumar'],
    cast: [
      { name: 'Allu Arjun', character: 'Pushpa Raj' },
      { name: 'Fahadh Faasil', character: 'Bhanwar Singh Shekhawat' },
      { name: 'Rashmika Mandanna', character: 'Srivalli' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/1kVK0MZlbI4',
    ottAvailability: [
      { platform: 'Netflix', url: 'https://www.netflix.com', type: 'subscription', region: 'India' }
    ],
    isTrending: true,
    isUpcoming: false
  },

  // --- WEB SERIES ---
  {
    id: 'series-stranger-things',
    title: 'Stranger Things',
    tagline: 'Every ending has a beginning.',
    synopsis: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl with telekinetic powers.',
    type: 'WEB SERIES',
    industry: 'HOLLYWOOD',
    posterUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2016,
    releaseDate: '2016-07-15',
    rating: 8.7,
    voteCount: 39000,
    runtime: 55,
    genres: ['Drama', 'Fantasy', 'Horror', 'Sci-Fi'],
    languages: ['English', 'Hindi'],
    directors: ['The Duffer Brothers'],
    cast: [
      { name: 'Millie Bobby Brown', character: 'Eleven' },
      { name: 'David Harbour', character: 'Jim Hopper' },
      { name: 'Winona Ryder', character: 'Joyce Byers' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/b9EkMc79ZSU',
    ottAvailability: [
      { platform: 'Netflix', url: 'https://www.netflix.com', type: 'subscription', region: 'India' }
    ],
    isTrending: true,
    isTopRated: true,
    seasons: [
      {
        seasonNumber: 1,
        title: 'Season 1',
        episodeCount: 8,
        episodes: [
          {
            episodeNumber: 1,
            seasonNumber: 1,
            title: 'Chapter One: The Vanishing of Will Byers',
            synopsis: 'On his way home from a friend\'s house, young Will sees something terrifying. Nearby, a sinister secret lurks in the depths of a government lab.',
            runtime: 49,
            thumbnailUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
            releaseDate: '2016-07-15'
          },
          {
            episodeNumber: 2,
            seasonNumber: 1,
            title: 'Chapter Two: The Weirdo on Maple Street',
            synopsis: 'Lucas, Mike and Dustin try to talk to the girl they found in the woods. Hopper questions an anxious Joyce about a suspicious phone call.',
            runtime: 55,
            thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
            releaseDate: '2016-07-15'
          }
        ]
      }
    ]
  },
  {
    id: 'series-mirzapur',
    title: 'Mirzapur',
    tagline: 'Bhaukaal machayenge.',
    synopsis: 'The iron-fisted Akhandanand Tripathi is a millionaire carpet exporter and the mafia don of Mirzapur. His son Munna is an unworthy, power-hungry heir who will stop at nothing to inherit his father\'s legacy.',
    type: 'WEB SERIES',
    industry: 'BOLLYWOOD',
    posterUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2018,
    releaseDate: '2018-11-16',
    rating: 8.5,
    voteCount: 26000,
    runtime: 50,
    genres: ['Action', 'Crime', 'Drama'],
    languages: ['Hindi'],
    directors: ['Karan Anshuman', 'Gurmmeet Singh'],
    cast: [
      { name: 'Pankaj Tripathi', character: 'Akhandanand Tripathi (Kaleen Bhaiya)' },
      { name: 'Ali Fazal', character: 'Guddu Pandit' },
      { name: 'Divyenndu', character: 'Munna Tripathi' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/ZNeGF-PvRHY',
    ottAvailability: [
      { platform: 'Amazon Prime Video', url: 'https://www.primevideo.com', type: 'subscription', region: 'India' }
    ],
    isTrending: true,
    seasons: [
      {
        seasonNumber: 1,
        title: 'Season 1',
        episodeCount: 9,
        episodes: [
          {
            episodeNumber: 1,
            seasonNumber: 1,
            title: 'Jholkal',
            synopsis: 'A shocking incident at a wedding procession leads to a conflict between law-abiding lawyer Ramakant Pandit and the dreaded crime boss Kaleen Bhaiya.',
            runtime: 54,
            thumbnailUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
            releaseDate: '2018-11-16'
          }
        ]
      }
    ]
  },
  {
    id: 'series-loki',
    title: 'Loki',
    tagline: 'Glorious Purpose.',
    synopsis: 'The mercurial villain Loki resumes his role as the God of Mischief in a new series that takes place after the events of Avengers: Endgame. Brought to the mysterious Time Variance Authority, he is tasked with fixing broken timelines.',
    type: 'WEB SERIES',
    industry: 'MARVEL',
    posterUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2021,
    releaseDate: '2021-06-09',
    rating: 8.2,
    voteCount: 21000,
    runtime: 50,
    genres: ['Action', 'Adventure', 'Fantasy', 'Sci-Fi'],
    languages: ['English', 'Hindi', 'Tamil', 'Telugu'],
    directors: ['Kate Herron', 'Justin Benson', 'Aaron Moorhead'],
    cast: [
      { name: 'Tom Hiddleston', character: 'Loki' },
      { name: 'Owen Wilson', character: 'Mobius M. Mobius' },
      { name: 'Sophia Di Martino', character: 'Sylvie' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/nW948Va-l10',
    ottAvailability: [
      { platform: 'JioHotstar', url: 'https://www.hotstar.com', type: 'subscription', region: 'India' }
    ],
    marvelDetails: {
      phase: 'Phase 4',
      universe: 'MCU',
      chronologicalOrder: 24,
      theatricalOrder: 25,
      mainCharacters: ['Loki', 'Mobius', 'Sylvie']
    },
    seasons: [
      {
        seasonNumber: 1,
        title: 'Season 1',
        episodeCount: 6,
        episodes: [
          {
            episodeNumber: 1,
            seasonNumber: 1,
            title: 'Glorious Purpose',
            synopsis: 'After stealing the Tesseract during the events of Avengers: Endgame, an alternate version of Loki is brought to the Time Variance Authority.',
            runtime: 51,
            thumbnailUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600&auto=format&fit=crop',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
            releaseDate: '2021-06-09'
          }
        ]
      }
    ]
  },

  // --- DOCUMENTARY ---
  {
    id: 'doc-our-planet',
    title: 'Our Planet',
    tagline: 'Experience our planet\'s natural beauty and examine how climate change impacts all living creatures.',
    synopsis: 'Witness the planet\'s breathtaking natural beauty and discover how climate change impacts all living creatures in this ambitious documentary of spectacular scope narrated by Sir David Attenborough.',
    type: 'DOCUMENTARY',
    industry: 'HOLLYWOOD',
    posterUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2019,
    releaseDate: '2019-04-05',
    rating: 9.3,
    voteCount: 18500,
    runtime: 50,
    genres: ['Documentary', 'Nature'],
    languages: ['English', 'Hindi'],
    directors: ['Alastair Fothergill'],
    cast: [
      { name: 'David Attenborough', character: 'Narrator' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/aETNYyrqNYE',
    ottAvailability: [
      { platform: 'Netflix', url: 'https://www.netflix.com', type: 'subscription', region: 'India' }
    ],
    isFeatured: true,
    isTopRated: true
  },
  {
    id: 'doc-elephant-whisperers',
    title: 'The Elephant Whisperers',
    tagline: 'A love story between humans and giants.',
    synopsis: 'Bomman and Bellie, an indigenous couple in South India, devote their lives to caring for an orphaned baby elephant named Raghu, forging an extraordinary family like no other.',
    type: 'DOCUMENTARY',
    industry: 'BOLLYWOOD',
    posterUrl: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2022,
    releaseDate: '2022-12-08',
    rating: 8.5,
    voteCount: 12000,
    runtime: 41,
    genres: ['Documentary', 'Short'],
    languages: ['Tamil', 'Hindi', 'English'],
    directors: ['Kartiki Gonsalves'],
    cast: [
      { name: 'Bomman', character: 'Self' },
      { name: 'Bellie', character: 'Self' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/fCgq_p2_13k',
    ottAvailability: [
      { platform: 'Netflix', url: 'https://www.netflix.com', type: 'subscription', region: 'India' }
    ],
    isTopRated: true,
    isHiddenGem: true
  },
  {
    id: 'doc-formula-1-drive-to-survive',
    title: 'Formula 1: Drive to Survive',
    tagline: 'Racing is a state of mind.',
    synopsis: 'Drivers, managers and team owners live life in the fast lane — both on and off the track — during each cutthroat season of Formula 1 racing, giving fans unprecedented behind-the-scenes access.',
    type: 'DOCUMENTARY',
    industry: 'HOLLYWOOD',
    posterUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop',
    backdropUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1600&auto=format&fit=crop',
    releaseYear: 2019,
    releaseDate: '2019-03-08',
    rating: 8.6,
    voteCount: 16000,
    runtime: 45,
    genres: ['Documentary', 'Sport'],
    languages: ['English'],
    directors: ['James Gay-Rees', 'Paul Martin'],
    cast: [
      { name: 'Lewis Hamilton', character: 'Self' },
      { name: 'Max Verstappen', character: 'Self' },
      { name: 'Toto Wolff', character: 'Self' }
    ],
    trailerUrl: 'https://www.youtube.com/embed/wtJPe1ksS6E',
    ottAvailability: [
      { platform: 'Netflix', url: 'https://www.netflix.com', type: 'subscription', region: 'India' }
    ],
    isTrending: true
  }
];
