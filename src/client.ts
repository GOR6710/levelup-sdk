import axios, { AxiosInstance, AxiosError } from 'axios';
import type { 
  ApiResponse, 
  LoginCredentials, 
  RegisterCredentials, 
  AuthResponse,
  Task,
  UserStats,
  Achievement,
  User
} from './types';

export class LevelUpAPI {
  private client: AxiosInstance;
  private token: string | null = null;
  private refreshToken: string | null = null;
  private baseURL: string;

  constructor(baseURL: string, getToken?: () => string | null) {
    this.baseURL = baseURL;
    this.client = axios.create({
      baseURL,
      headers: {
        'Content-Type': 'application/json'
      }
    });

    // 请求拦截器 - 添加 token
    this.client.interceptors.request.use(
      (config) => {
        const token = getToken ? getToken() : this.token;
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // 响应拦截器 - 处理 token 刷新
    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config;
        
        if (error.response?.status === 401 && originalRequest) {
          try {
            const newToken = await this.refreshAccessToken();
            if (newToken) {
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
              return this.client(originalRequest);
            }
          } catch (refreshError) {
            return Promise.reject(refreshError);
          }
        }
        
        return Promise.reject(error);
      }
    );
  }

  setTokens(accessToken: string, refreshToken: string) {
    this.token = accessToken;
    this.refreshToken = refreshToken;
  }

  clearTokens() {
    this.token = null;
    this.refreshToken = null;
  }

  private async refreshAccessToken(): Promise<string | null> {
    if (!this.refreshToken) return null;

    try {
      const response = await axios.post(`${this.baseURL}/auth/refresh`, {
        refreshToken: this.refreshToken
      });

      if (response.data.success) {
        this.token = response.data.accessToken;
        return this.token;
      }
    } catch (error) {
      console.error('Token refresh failed:', error);
    }

    return null;
  }

  // 认证相关
  async register(credentials: RegisterCredentials): Promise<ApiResponse<AuthResponse>> {
    const response = await this.client.post('/auth/register', credentials);
    if (response.data.success) {
      this.setTokens(response.data.accessToken, response.data.refreshToken);
    }
    return response.data;
  }

  async login(credentials: LoginCredentials): Promise<ApiResponse<AuthResponse>> {
    const response = await this.client.post('/auth/login', credentials);
    if (response.data.success) {
      this.setTokens(response.data.accessToken, response.data.refreshToken);
    }
    return response.data;
  }

  async logout(): Promise<ApiResponse<void>> {
    const response = await this.client.post('/auth/logout');
    this.clearTokens();
    return response.data;
  }

  // 任务相关
  async getTasks(): Promise<ApiResponse<Task[]>> {
    const response = await this.client.get('/tasks');
    return response.data;
  }

  async createTask(task: Partial<Task>): Promise<ApiResponse<Task>> {
    const response = await this.client.post('/tasks', task);
    return response.data;
  }

  async updateTask(taskId: string, updates: Partial<Task>): Promise<ApiResponse<Task>> {
    const response = await this.client.put(`/tasks/${taskId}`, updates);
    return response.data;
  }

  async completeTask(taskId: string): Promise<ApiResponse<Task>> {
    const response = await this.client.put(`/tasks/${taskId}/complete`);
    return response.data;
  }

  async deleteTask(taskId: string): Promise<ApiResponse<void>> {
    const response = await this.client.delete(`/tasks/${taskId}`);
    return response.data;
  }

  // 统计相关
  async getStats(): Promise<ApiResponse<{ stats: any[]; userStats: UserStats }>> {
    const response = await this.client.get('/stats');
    return response.data;
  }

  // 成就相关
  async getAchievements(): Promise<ApiResponse<Achievement[]>> {
    const response = await this.client.get('/achievements');
    return response.data;
  }

  // 用户相关
  async getUser(): Promise<ApiResponse<User>> {
    const response = await this.client.get('/user');
    return response.data;
  }

  async updateUser(updates: Partial<User>): Promise<ApiResponse<User>> {
    const response = await this.client.put('/user', updates);
    return response.data;
  }
}

export default LevelUpAPI;
