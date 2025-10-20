export declare function formatDate(date: Date | string): string;
export declare function isToday(date: Date | string): boolean;
export declare function isPast(date: Date | string): boolean;
export declare function truncate(str: string, maxLength: number): string;
export declare function slugify(str: string): string;
export declare function isValidEmail(email: string): boolean;
export declare function isValidPassword(password: string): boolean;
export declare function buildQueryString(params: Record<string, any>): string;
export declare class AppError extends Error {
    statusCode: number;
    isOperational: boolean;
    constructor(message: string, statusCode?: number, isOperational?: boolean);
}
//# sourceMappingURL=index.d.ts.map