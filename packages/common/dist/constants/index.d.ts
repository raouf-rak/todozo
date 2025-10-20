export declare const API_VERSION = "v1";
export declare const API_ENDPOINTS: {
    readonly AUTH_SIGNUP: "/api/auth/signup";
    readonly AUTH_LOGIN: "/api/auth/login";
    readonly AUTH_ME: "/api/auth/me";
    readonly USERS: "/api/users";
    readonly USER_FOLLOWERS: (userId: string) => string;
    readonly USER_FOLLOWING: (userId: string) => string;
    readonly USER_FOLLOW: (userId: string) => string;
    readonly TASKS: "/api/tasks";
    readonly TASK: (taskId: string) => string;
    readonly POSTS: "/api/posts";
    readonly POST: (postId: string) => string;
    readonly FEED_FOLLOWING: "/api/posts/feed/following";
    readonly FEED_PUBLIC: "/api/posts/feed/public";
    readonly POST_LIKE: (postId: string) => string;
    readonly POST_COMMENT: (postId: string) => string;
    readonly IA_SUGGEST_TASKS: "/api/ia/suggest-tasks";
    readonly IA_CREATE_TASK: "/api/ia/create-task";
};
export declare const LANGUAGES: {
    readonly FR: "fr";
    readonly EN: "en";
};
export declare const TASK_STATUS: {
    readonly PENDING: "PENDING";
    readonly DONE: "DONE";
    readonly SKIPPED: "SKIPPED";
};
export declare const BADGE_TYPES: {
    readonly FIRST_TASK: "first_task";
    readonly WEEK_STREAK: "week_streak";
    readonly MONTH_STREAK: "month_streak";
    readonly HUNDRED_TASKS: "hundred_tasks";
    readonly SOCIAL_BUTTERFLY: "social_butterfly";
};
export declare const LIMITS: {
    readonly MAX_TASK_TITLE_LENGTH: 200;
    readonly MAX_TASK_DESCRIPTION_LENGTH: 2000;
    readonly MAX_POST_CONTENT_LENGTH: 5000;
    readonly MAX_COMMENT_LENGTH: 1000;
    readonly MAX_USERNAME_LENGTH: 50;
    readonly MIN_PASSWORD_LENGTH: 8;
};
//# sourceMappingURL=index.d.ts.map