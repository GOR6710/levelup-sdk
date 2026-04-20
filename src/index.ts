import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';

// Types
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

// SDK Configuration
export interface LevelUpSDKConfig {
  baseURL: string;
  getToken?: () => string | null;
  onTokenRefresh?: (tokens: AuthTokens) => void;
}

// Main SDK Class
export class LevelUpSDK {
  private client: AxiosInstance;
  private config: LevelUpSDKConfig;

  constructor(config: LevelUpSDKConfig) {
    this.config = config;
    this.client = axios.create({
      baseURL: config.baseURL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = this.config.getToken?.();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor to handle token refresh
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;
        
        // If 401 and not already retrying
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;
          
          try {
            // Attempt to refresh token
            const refreshToken = this.config.getToken?.(); // In real implementation, get refresh token
            const response = await axios.post(`${this.config.baseURL}/auth/refresh`, {
              refreshToken,
            });
            
            if (response.data.success) {
              const newTokens = response.data.data.tokens;
              
              // Notify app about new tokens
              this.config.onTokenRefresh?.(newTokens);
              
              // Update header and retry
              originalRequest.headers.Authorization = `Bearer ${newTokens.accessToken}`;
              return this.client(originalRequest);
            }
          } catch (refreshError) {
            // Token refresh failed, user needs to re-login
            return Promise.reject(refreshError);
          }
        }
        
        return Promise.reject(error);
      }
    );
  }

  // Auth Methods
  async login(email: string, password: string): Promise<ApiResponse<{ user: User; tokens: AuthTokens }>> {
    try {
      const response = await this.client.post('/auth/login', { email, password });
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Login failed' };
    }
  }

  async register(email: string, username: string, password: string): Promise<ApiResponse<{ user: User; tokens: AuthTokens }>> {
    try {
      const response = await this.client.post('/auth/register', { email, username, password });
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Registration failed' };
    }
  }

  // Task Methods
  async getTasks(): Promise<ApiResponse<Task[]>> {
    try {
      const response = await this.client.get('/tasks');
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Failed to fetch tasks' };
    }
  }

  async createTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'completed'>): Promise<ApiResponse<Task>> {
    try {
      const response = await this.client.post('/tasks', task);
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Failed to create task' };
    }
  }

  async updateTask(id: string, updates: Partial<Task>): Promise<ApiResponse<Task>> {
    try {
      const response = await this.client.put('/tasks', { id, updates });
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Failed to update task' };
    }
  }

  async completeTask(id: string): Promise<ApiResponse<Task>> {
    return this.updateTask(id, { completed: true, completedAt: new Date().toISOString() });
  }

  async deleteTask(id: string): Promise<ApiResponse<void>> {
    try {
      const response = await this.client.delete(`/tasks?id=${id}`);
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Failed to delete task' };
    }
  }

  // Stats Methods
  async getStats(): Promise<ApiResponse<{ userStats: UserStats; stats: Stat[] }>> {
    try {
      const response = await this.client.get('/stats');
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Failed to fetch stats' };
    }
  }

  // Generic request method for custom endpoints
  async request<T>(config: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await this.client.request(config);
      return { success: true, data: response.data };
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Request failed' };
    }
  }
}

// Export types
export * from './types';

// Default export
export default LevelUpSDK;
