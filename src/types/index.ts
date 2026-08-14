export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  createdAt: Date;
  totalGamesPlayed: number;
  totalScore: number;
}

export interface GameScore {
  id: string;
  userId: string;
  userName: string;
  gameId: string;
  gameName: string;
  score: number;
  timestamp: Date;
  weekId: string; // Format: YYYY-WW (e.g., 2026-01)
}

export interface Game {
  id: string;
  name: string;
  description: string;
  category: GameCategory;
  icon: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert';
  component: React.ComponentType<GameProps>;
  instructions: string;
  color: string;
}

export interface GameProps {
  onGameEnd: (score: number) => void;
  userId?: string;
  userName?: string;
}

export type GameCategory = 'Action' | 'Puzzle' | 'Arcade' | 'Reaction' | 'Strategy';

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  userName: string;
  score: number;
  gamesPlayed: number;
  timestamp: Date;
}
