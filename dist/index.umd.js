(function (global, factory) {
    typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('axios')) :
    typeof define === 'function' && define.amd ? define(['exports', 'axios'], factory) :
    (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.LevelUpSDK = {}, global.axios));
})(this, (function (exports, axios) { 'use strict';

    // Main SDK Class
    class LevelUpSDK {
        constructor(config) {
            this.config = config;
            this.client = axios.create({
                baseURL: config.baseURL,
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            // Request interceptor to add auth token
            this.client.interceptors.request.use((config) => {
                const token = this.config.getToken?.();
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
            }, (error) => Promise.reject(error));
        }
        // Auth Methods
        async login(email, password) {
            try {
                const response = await this.client.post('/auth/login', { email, password });
                return response.data;
            }
            catch (error) {
                return { success: false, error: error.response?.data?.error || 'Login failed' };
            }
        }
        async register(email, username, password) {
            try {
                const response = await this.client.post('/auth/register', { email, username, password });
                return response.data;
            }
            catch (error) {
                return { success: false, error: error.response?.data?.error || 'Registration failed' };
            }
        }
        // Task Methods
        async getTasks() {
            try {
                const response = await this.client.get('/tasks');
                return response.data;
            }
            catch (error) {
                return { success: false, error: error.response?.data?.error || 'Failed to fetch tasks' };
            }
        }
        async createTask(task) {
            try {
                const response = await this.client.post('/tasks', task);
                return response.data;
            }
            catch (error) {
                return { success: false, error: error.response?.data?.error || 'Failed to create task' };
            }
        }
        async updateTask(id, updates) {
            try {
                const response = await this.client.put('/tasks', { id, updates });
                return response.data;
            }
            catch (error) {
                return { success: false, error: error.response?.data?.error || 'Failed to update task' };
            }
        }
        async completeTask(id) {
            return this.updateTask(id, { completed: true, completedAt: new Date().toISOString() });
        }
        async deleteTask(id) {
            try {
                const response = await this.client.delete(`/tasks?id=${id}`);
                return response.data;
            }
            catch (error) {
                return { success: false, error: error.response?.data?.error || 'Failed to delete task' };
            }
        }
        // Stats Methods
        async getStats() {
            try {
                const response = await this.client.get('/stats');
                return response.data;
            }
            catch (error) {
                return { success: false, error: error.response?.data?.error || 'Failed to fetch stats' };
            }
        }
        // Generic request method for custom endpoints
        async request(config) {
            try {
                const response = await this.client.request(config);
                return { success: true, data: response.data };
            }
            catch (error) {
                return { success: false, error: error.response?.data?.error || 'Request failed' };
            }
        }
    }

    exports.LevelUpSDK = LevelUpSDK;
    exports.default = LevelUpSDK;

    Object.defineProperty(exports, '__esModule', { value: true });

}));
//# sourceMappingURL=index.umd.js.map
