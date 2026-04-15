# LevelUp SDK 使用指南

## 安装

```bash
npm install @levelup/sdk
# 或
yarn add @levelup/sdk
```

## 快速开始

### 1. 初始化 SDK

```typescript
import { LevelUpSDK } from '@levelup/sdk';

const sdk = new LevelUpSDK({
  baseURL: 'https://api.levelup.app/api',
  getToken: () => localStorage.getItem('accessToken'), // Web
  // getToken: () => AsyncStorage.getItem('accessToken'), // React Native
});
```

### 2. 登录

```typescript
const result = await sdk.login('user@example.com', 'password');

if (result.success) {
  const { user, tokens } = result.data;
  localStorage.setItem('accessToken', tokens.accessToken);
  localStorage.setItem('refreshToken', tokens.refreshToken);
  console.log('登录成功:', user.username);
} else {
  console.error('登录失败:', result.error);
}
```

### 3. 获取任务列表

```typescript
const result = await sdk.getTasks();

if (result.success) {
  const tasks = result.data;
  tasks.forEach(task => {
    console.log(`${task.title} - ${task.completed ? '已完成' : '待完成'}`);
  });
}
```

### 4. 完成任务

```typescript
const result = await sdk.completeTask('task-id-123');

if (result.success) {
  console.log('任务完成! 获得 XP:', result.data.xp);
}
```

### 5. 获取用户属性

```typescript
const result = await sdk.getStats();

if (result.success) {
  const { userStats, stats } = result.data;
  console.log(`等级: ${userStats.level}`);
  console.log(`XP: ${userStats.currentXP}/${userStats.maxXP}`);
  stats.forEach(stat => {
    console.log(`${stat.icon} ${stat.name}: ${stat.value}/${stat.maxValue}`);
  });
}
```

## React Native 示例

```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LevelUpSDK } from '@levelup/sdk';

const sdk = new LevelUpSDK({
  baseURL: 'https://api.levelup.app/api',
  getToken: async () => {
    return await AsyncStorage.getItem('accessToken');
  },
});

// 使用方式相同
const login = async (email: string, password: string) => {
  const result = await sdk.login(email, password);
  if (result.success) {
    await AsyncStorage.setItem('accessToken', result.data.tokens.accessToken);
  }
  return result;
};
```

## HarmonyOS (ArkTS) 示例

```typescript
import { LevelUpSDK } from '@levelup/sdk';

// 使用首选项存储 token
import preferences from '@ohos.data.preferences';

const sdk = new LevelUpSDK({
  baseURL: 'https://api.levelup.app/api',
  getToken: async () => {
    const pref = await preferences.getPreferences(getContext(), 'auth');
    return await pref.get('accessToken', '');
  },
});
```

## API 参考

### Auth
- `login(email, password)` - 用户登录
- `register(email, username, password)` - 用户注册

### Tasks
- `getTasks()` - 获取所有任务
- `createTask(task)` - 创建任务
- `updateTask(id, updates)` - 更新任务
- `completeTask(id)` - 完成任务
- `deleteTask(id)` - 删除任务

### Stats
- `getStats()` - 获取用户属性和统计

## 类型定义

```typescript
interface Task {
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

interface UserStats {
  level: number;
  currentXP: number;
  maxXP: number;
  totalPower: number;
  achievementsCount: number;
  streakDays: number;
}

interface Stat {
  name: string;
  value: number;
  maxValue: number;
  icon: string;
  color: string;
}
```

## 完整示例项目

查看 GitHub 上的示例:
- Web: <https://github.com/GOR6710/levelup>
- React Native: <https://github.com/GOR6710/levelup-mobile>
- HarmonyOS: <https://github.com/GOR6710/levelup-harmony>
