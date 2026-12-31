class ApiError extends Error {
    readonly statusCode: number;
    readonly details?: unknown;

    constructor(message: string, statusCode: number, details?: unknown) {
        super(message);
        this.statusCode = statusCode;
        this.details = details;
        this.name = 'ApiError';
        Error.captureStackTrace(this, this.constructor);
    }

}

export default ApiError;

export function badRequestError(message: string) {
    return new ApiError(message, 400);
}

export function notFoundError(message: string, details?: unknown) {
    return new ApiError(message, 404, details);
}

export function internalServerError(message="Internal Server Error") {
    return new ApiError(message, 500);
}

export function unauthorizedError(message: string) {
    return new ApiError(message, 401);
}

export function forbiddenError(message: string) {
    return new ApiError(message, 403);
}

export function conflictError(message: string) {
    return new ApiError(message, 409);
}

export function gatewayTimeoutError(message: string) {
    return new ApiError(message, 504);
}

export function routeNotFoundError(message: string, details?: unknown) {
    return new ApiError(message, 404, details);
}