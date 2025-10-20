"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LIMITS = exports.BADGE_TYPES = exports.TASK_STATUS = exports.LANGUAGES = exports.API_ENDPOINTS = exports.API_VERSION = void 0;
// API Constants
exports.API_VERSION = 'v1';
exports.API_ENDPOINTS = {
    // Auth
    AUTH_SIGNUP: '/api/auth/signup',
    AUTH_LOGIN: '/api/auth/login',
    AUTH_ME: '/api/auth/me',
    // Users
    USERS: '/api/users',
    USER_FOLLOWERS: (userId) => `/api/users/${userId}/followers`,
    USER_FOLLOWING: (userId) => `/api/users/${userId}/following`,
    USER_FOLLOW: (userId) => `/api/users/${userId}/follow`,
    // Tasks
    TASKS: '/api/tasks',
    TASK: (taskId) => `/api/tasks/${taskId}`,
    // Posts
    POSTS: '/api/posts',
    POST: (postId) => `/api/posts/${postId}`,
    FEED_FOLLOWING: '/api/posts/feed/following',
    FEED_PUBLIC: '/api/posts/feed/public',
    POST_LIKE: (postId) => `/api/posts/${postId}/like`,
    POST_COMMENT: (postId) => `/api/posts/${postId}/comment`,
    // AI
    IA_SUGGEST_TASKS: '/api/ia/suggest-tasks',
    IA_CREATE_TASK: '/api/ia/create-task',
};
// App Constants
exports.LANGUAGES = {
    FR: 'fr',
    EN: 'en',
};
exports.TASK_STATUS = {
    PENDING: 'PENDING',
    DONE: 'DONE',
    SKIPPED: 'SKIPPED',
};
// Badge Types
exports.BADGE_TYPES = {
    FIRST_TASK: 'first_task',
    WEEK_STREAK: 'week_streak',
    MONTH_STREAK: 'month_streak',
    HUNDRED_TASKS: 'hundred_tasks',
    SOCIAL_BUTTERFLY: 'social_butterfly',
};
// Limits
exports.LIMITS = {
    MAX_TASK_TITLE_LENGTH: 200,
    MAX_TASK_DESCRIPTION_LENGTH: 2000,
    MAX_POST_CONTENT_LENGTH: 5000,
    MAX_COMMENT_LENGTH: 1000,
    MAX_USERNAME_LENGTH: 50,
    MIN_PASSWORD_LENGTH: 8,
};
//# sourceMappingURL=index.js.map