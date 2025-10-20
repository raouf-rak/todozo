// API Constants
export const API_VERSION = 'v1';

export const API_ENDPOINTS = {
  // Auth
  AUTH_SIGNUP: '/api/auth/signup',
  AUTH_LOGIN: '/api/auth/login',
  AUTH_ME: '/api/auth/me',
  
  // Users
  USERS: '/api/users',
  USER_FOLLOWERS: (userId: string) => `/api/users/${userId}/followers`,
  USER_FOLLOWING: (userId: string) => `/api/users/${userId}/following`,
  USER_FOLLOW: (userId: string) => `/api/users/${userId}/follow`,
  
  // Tasks
  TASKS: '/api/tasks',
  TASK: (taskId: string) => `/api/tasks/${taskId}`,
  
  // Posts
  POSTS: '/api/posts',
  POST: (postId: string) => `/api/posts/${postId}`,
  FEED_FOLLOWING: '/api/posts/feed/following',
  FEED_PUBLIC: '/api/posts/feed/public',
  POST_LIKE: (postId: string) => `/api/posts/${postId}/like`,
  POST_COMMENT: (postId: string) => `/api/posts/${postId}/comment`,
  
  // AI
  IA_SUGGEST_TASKS: '/api/ia/suggest-tasks',
  IA_CREATE_TASK: '/api/ia/create-task',
} as const;

// App Constants
export const LANGUAGES = {
  FR: 'fr',
  EN: 'en',
} as const;

export const TASK_STATUS = {
  PENDING: 'PENDING',
  DONE: 'DONE',
  SKIPPED: 'SKIPPED',
} as const;

// Badge Types
export const BADGE_TYPES = {
  FIRST_TASK: 'first_task',
  WEEK_STREAK: 'week_streak',
  MONTH_STREAK: 'month_streak',
  HUNDRED_TASKS: 'hundred_tasks',
  SOCIAL_BUTTERFLY: 'social_butterfly',
} as const;

// Limits
export const LIMITS = {
  MAX_TASK_TITLE_LENGTH: 200,
  MAX_TASK_DESCRIPTION_LENGTH: 2000,
  MAX_POST_CONTENT_LENGTH: 5000,
  MAX_COMMENT_LENGTH: 1000,
  MAX_USERNAME_LENGTH: 50,
  MIN_PASSWORD_LENGTH: 8,
} as const;

