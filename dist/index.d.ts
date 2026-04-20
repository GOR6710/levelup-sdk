import { AxiosRequestConfig } from 'axios';
export interface Task {
    id: string;
    title: string;
    description?: string;
    type: 'main' | 'daily' | 'side';
    difficulty: 'easy' | 'medium' | 'hard';
    xp: number;
    completed: boolean;
    completedAt?: string;
    createdAt: string;
    updatedAt: string;
}
export interface UserStats {
    level: number;
    currentXP: number;
    maxXP: number;
    totalPower: number;
    achievementsCount: number;
    streakDays: number;
}
export interface Stat {
    name: string;
    value: number;
    maxValue: number;
    icon: string;
    color: string;
}
export interface User {
    id: string;
    email: string;
    username: string;
    avatar?: string;
    createdAt: string;
}
export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
    expiresAt: number;
}
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}
export interface LevelUpSDKConfig {
    baseURL: string;
    getToken?: () => string | null;
    onTokenRefresh?: (tokens: AuthTokens) => void;
}
export declare class LevelUpSDK {
    private client;
    private config;
    constructor(config: LevelUpSDKConfig);
    login(email: string, password: string): Promise<ApiResponse<{
        user: User;
        tokens: AuthTokens;
    }>>;
    register(email: string, username: string, password: string): Promise<ApiResponse<{
        user: User;
        tokens: AuthTokens;
    }>>;
    getTasks(): Promise<ApiResponse<Task[]>>;
    createTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'completed'>): Promise<ApiResponse<Task>>;
    updateTask(id: string, updates: Partial<Task>): Promise<ApiResponse<Task>>;
    completeTask(id: string): Promise<ApiResponse<Task>>;
    deleteTask(id: string): Promise<ApiResponse<void>>;
    getStats(): Promise<ApiResponse<{
        userStats: UserStats;
        stats: Stat[];
    }>>;
    request<T>(config: AxiosRequestConfig): Promise<ApiResponse<T>>;
}
export * from './types';
export default LevelUpSDK;
