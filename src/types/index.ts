export type CinemaIndustry = 'MARVEL' | 'HOLLYWOOD' | 'BOLLYWOOD' | 'TOLLYWOOD';

export type ContentType = 'MOVIES' | 'WEB SERIES' | 'DOCUMENTARY';

export type OTTPlatform = 
  | 'Netflix' 
  | 'Amazon Prime Video' 
  | 'JioHotstar' 
  | 'ZEE5' 
  | 'Sony LIV' 
  | 'Apple TV+'
  | 'YouTube Movies';

export interface OTTAvailability {
  platform: OTTPlatform;
  url: string;
  type: 'subscription' | 'rent' | 'free';
  price?: string;
  region: 'India' | 'Global' | 'US';
}

export interface CastMember {
  name: string;
  character: string;
  avatarUrl?: string;
}

export interface Episode {
  episodeNumber: number;
  seasonNumber: number;
  title: string;
  synopsis: string;
  runtime: number; // minutes
  thumbnailUrl: string;
  videoUrl: string;
  releaseDate: string;
}

export interface Season {
  seasonNumber: number;
  title: string;
  episodeCount: number;
  episodes: Episode[];
}

export interface TitleItem {
  id: string;
  title: string;
  tagline?: string;
  synopsis: string;
  type: ContentType;
  industry: CinemaIndustry;
  posterUrl: string;
  backdropUrl: string;
  releaseYear: number;
  releaseDate: string;
  rating: number; // TMDB style e.g. 8.4
  voteCount: number;
  runtime: number; // minutes
  genres: string[];
  languages: string[];
  directors: string[];
  cast: CastMember[];
  trailerUrl: string; // YouTube embed or MP4
  streamUrl?: string; // Authorized player URL (demo HLS / MP4)
  ottAvailability: OTTAvailability[];
  isFeatured?: boolean;
  isTrending?: boolean;
  isTopRated?: boolean;
  isRecentlyAdded?: boolean;
  isHiddenGem?: boolean;
  isUpcoming?: boolean;
  
  // Specific to Marvel Universe
  marvelDetails?: {
    phase?: string; // "Phase 1", "Phase 2", "Phase 3", "Phase 4", "Phase 5", "Multiverse Saga"
    universe: 'MCU' | 'Fox X-Men' | 'Spider-Man' | 'Venom-verse' | 'Fantastic Four' | 'Animated' | 'Legacy';
    chronologicalOrder: number;
    theatricalOrder: number;
    mainCharacters: string[];
  };

  // Specific to Series
  seasons?: Season[];
}

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  username: string;
  avatarUrl: string;
  industries: CinemaIndustry[];
  contentTypes: ContentType[];
  favouriteGenres: string[];
  preferredLanguages: string[];
  favouriteActors: string[];
  favouriteDirectors: string[];
  onboardingCompleted: boolean;
  createdAt: string;
}

export interface WatchlistItem {
  titleId: string;
  addedAt: string;
  watched: boolean;
  watchedAt?: string;
  userRating?: number;
  userReview?: string;
  progressPercent?: number;
  progressSeconds?: number;
}

export interface AIChatMessage {
  id: string;
  sender: 'user' | 'java-ai';
  text: string;
  timestamp: string;
  recommendedTitles?: TitleItem[];
  suggestedPrompts?: string[];
  streamingAdvice?: string;
}
