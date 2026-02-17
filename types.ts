
export type TabType = 'home' | 'leaderboard' | 'lessons' | 'profile';

export interface UserStats {
  level: number;
  stars: string;
  progress: number;
  rank: number;
  rankChange: number;
}

export interface UserProgress {
  points: number;
  completedStages: number[];
  isAuthenticated: boolean;
  username: string;
  avatar: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  category: string;
  completed: boolean;
}
