interface User {
    id: string;
    username: string;
    email: string;
    level: number;
    currentXP: number;
    maxXP: number;
    createdAt: string;
    updatedAt: string;
}
interface Task {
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
interface Stat {
    id: string;
    name: string;
    value: number;
    maxValue: number;
    icon: string;
    color: string;
    userId: string;
}
interface UserStats {
    level: number;
    currentXP: number;
    maxXP: number;
    totalPower: number;
    achievementsCount: number;
    streakDays: number;
}
interface Achievement {
    id: string;
    name: string;
    description: string;
    icon: string;
    category: string;
    requirement: number;
    unlockedAt?: string;
}
interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}
interface LoginCredentials {
    username: string;
    password: string;
}
interface RegisterCredentials extends LoginCredentials {
    email: string;
}
interface AuthResponse {
    user: User;
    accessToken: string;
    refreshToken: string;
}

declare class LevelUpAPI {
    private client;
    private token;
    private refreshToken;
    private baseURL;
    constructor(baseURL: string, getToken?: () => string | null);
    setTokens(accessToken: string, refreshToken: string): void;
    clearTokens(): void;
    private refreshAccessToken;
    register(credentials: RegisterCredentials): Promise<ApiResponse<AuthResponse>>;
    login(credentials: LoginCredentials): Promise<ApiResponse<AuthResponse>>;
    logout(): Promise<ApiResponse<void>>;
    getTasks(): Promise<ApiResponse<Task[]>>;
    createTask(task: Partial<Task>): Promise<ApiResponse<Task>>;
    updateTask(taskId: string, updates: Partial<Task>): Promise<ApiResponse<Task>>;
    completeTask(taskId: string): Promise<ApiResponse<Task>>;
    deleteTask(taskId: string): Promise<ApiResponse<void>>;
    getStats(): Promise<ApiResponse<{
        stats: any[];
        userStats: UserStats;
    }>>;
    getAchievements(): Promise<ApiResponse<Achievement[]>>;
    getUser(): Promise<ApiResponse<User>>;
    updateUser(updates: Partial<User>): Promise<ApiResponse<User>>;
}

export { type Achievement, type ApiResponse, type AuthResponse, LevelUpAPI, type LoginCredentials, type RegisterCredentials, type Stat, type Task, type User, type UserStats, LevelUpAPI as default };
