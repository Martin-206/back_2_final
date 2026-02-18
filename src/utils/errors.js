export class AppError extends Error {
  constructor(message, statusCode = 400, code = "APP_ERROR", details = null) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

export const ERRORS = {
  NOT_FOUND: (msg = "Not found", details = null) =>
    new AppError(msg, 404, "NOT_FOUND", details),

  UNAUTHORIZED: (msg = "Unauthorized", details = null) =>
    new AppError(msg, 401, "UNAUTHORIZED", details),

  FORBIDDEN: (msg = "Forbidden", details = null) =>
    new AppError(msg, 403, "FORBIDDEN", details),

  BAD_REQUEST: (msg = "Bad request", details = null) =>
    new AppError(msg, 400, "BAD_REQUEST", details),

  CONFLICT: (msg = "Conflict", details = null) =>
    new AppError(msg, 409, "CONFLICT", details),

  INTERNAL: (msg = "Internal error", details = null) =>
    new AppError(msg, 500, "INTERNAL", details),
};

export const isAppError = (err) => err instanceof AppError;
