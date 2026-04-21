"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  LevelUpAPI: () => LevelUpAPI,
  default: () => LevelUpAPI
});
module.exports = __toCommonJS(index_exports);

// src/client.ts
var import_axios = __toESM(require("axios"));
var LevelUpAPI = class {
  constructor(baseURL, getToken) {
    this.token = null;
    this.refreshToken = null;
    this.baseURL = baseURL;
    this.client = import_axios.default.create({
      baseURL,
      headers: {
        "Content-Type": "application/json"
      }
    });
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
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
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
  setTokens(accessToken, refreshToken) {
    this.token = accessToken;
    this.refreshToken = refreshToken;
  }
  clearTokens() {
    this.token = null;
    this.refreshToken = null;
  }
  async refreshAccessToken() {
    if (!this.refreshToken) return null;
    try {
      const response = await import_axios.default.post(`${this.baseURL}/auth/refresh`, {
        refreshToken: this.refreshToken
      });
      if (response.data.success) {
        this.token = response.data.accessToken;
        return this.token;
      }
    } catch (error) {
      console.error("Token refresh failed:", error);
    }
    return null;
  }
  // 认证相关
  async register(credentials) {
    const response = await this.client.post("/auth/register", credentials);
    if (response.data.success) {
      this.setTokens(response.data.accessToken, response.data.refreshToken);
    }
    return response.data;
  }
  async login(credentials) {
    const response = await this.client.post("/auth/login", credentials);
    if (response.data.success) {
      this.setTokens(response.data.accessToken, response.data.refreshToken);
    }
    return response.data;
  }
  async logout() {
    const response = await this.client.post("/auth/logout");
    this.clearTokens();
    return response.data;
  }
  // 任务相关
  async getTasks() {
    const response = await this.client.get("/tasks");
    return response.data;
  }
  async createTask(task) {
    const response = await this.client.post("/tasks", task);
    return response.data;
  }
  async updateTask(taskId, updates) {
    const response = await this.client.put(`/tasks/${taskId}`, updates);
    return response.data;
  }
  async completeTask(taskId) {
    const response = await this.client.put(`/tasks/${taskId}/complete`);
    return response.data;
  }
  async deleteTask(taskId) {
    const response = await this.client.delete(`/tasks/${taskId}`);
    return response.data;
  }
  // 统计相关
  async getStats() {
    const response = await this.client.get("/stats");
    return response.data;
  }
  // 成就相关
  async getAchievements() {
    const response = await this.client.get("/achievements");
    return response.data;
  }
  // 用户相关
  async getUser() {
    const response = await this.client.get("/user");
    return response.data;
  }
  async updateUser(updates) {
    const response = await this.client.put("/user", updates);
    return response.data;
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  LevelUpAPI
});
