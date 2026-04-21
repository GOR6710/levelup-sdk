export interface User {
  id: string;
  username: string;
  email: string;
  level: number;
  currentXP: number;
  maxXP: number;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  type: 'main' | 'daily' | 'side';
  difficulty: 'easy' | 'medium' | 'hard';
  xp: number;
  completed: boolean;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Stat {
  id: string;
  name: string;
  value: number;
  maxValue: number;
  icon: string;
  color: string;
  userId: string;
}

export interface UserStats {
  level: number;
  currentXP: number;
  maxXP: number;
  totalPower: number;
  achievementsCount: number;
  streakDays: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  requirement: number;
  unlockedAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterCredentials extends LoginCredentials {
  email: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}
