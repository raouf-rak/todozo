export type Language = 'FR' | 'EN';
export type TaskStatus = 'PENDING' | 'DONE' | 'SKIPPED';
export interface User {
    id: string;
    email: string;
    name: string;
    password?: string;
    avatarUrl?: string;
    language: Language;
    isPublicProfile: boolean;
    streakCount: number;
    createdAt: Date;
    updatedAt: Date;
}
export interface Task {
    id: string;
    userId: string;
    title: string;
    description?: string;
    dueDate?: Date;
    repeatRule?: string;
    status: TaskStatus;
    createdAt: Date;
    updatedAt: Date;
}
export interface Post {
    id: string;
    userId: string;
    taskId?: string;
    content: string;
    imageUrl?: string;
    isPublic: boolean;
    createdAt: Date;
    updatedAt: Date;
    user?: User;
    task?: Task;
}
export interface Comment {
    id: string;
    postId: string;
    userId: string;
    content: string;
    createdAt: Date;
}
export interface Like {
    id: string;
    postId: string;
    userId: string;
    createdAt: Date;
}
export interface Follower {
    id: string;
    followerId: string;
    followingId: string;
    createdAt: Date;
}
export interface Badge {
    id: string;
    name: string;
    description: string;
    iconUrl?: string;
    createdAt: Date;
}
export interface UserBadge {
    id: string;
    userId: string;
    badgeId: string;
    awardedAt: Date;
    badge?: Badge;
}
export interface IAInteraction {
    id: string;
    userId: string;
    inputPrompt: string;
    outputResponse: string;
    createdAt: Date;
}
export interface ApiResponse<T> {
    data?: T;
    error?: string;
    message?: string;
}
export interface LoginRequest {
    email: string;
    password: string;
}
export interface SignupRequest {
    email: string;
    password: string;
    name: string;
    language?: Language;
}
export interface AuthResponse {
    user: User;
    token: string;
}
export interface CreateTaskRequest {
    title: string;
    description?: string;
    dueDate?: string;
    repeatRule?: string;
}
export interface UpdateTaskRequest {
    title?: string;
    description?: string;
    dueDate?: string;
    repeatRule?: string;
    status?: TaskStatus;
}
export interface CreatePostRequest {
    content: string;
    taskId?: string;
    imageUrl?: string;
    isPublic?: boolean;
}
export interface IAPromptRequest {
    prompt: string;
}
export interface IAPromptResponse {
    suggestions: Array<{
        title: string;
        description?: string;
    }>;
}
//# sourceMappingURL=index.d.ts.map