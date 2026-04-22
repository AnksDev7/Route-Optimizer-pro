/**
 * Error Handling Middleware
 * Centralized error handling for all routes
 */

class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        Error.captureStackTrace(this, this.constructor);
    }
}

// Async error wrapper to avoid try-catch in routes
const catchAsync = (fn) => (req, res, next) => {
    fn(req, res, next).catch(next);
};

// Error handling middleware
const errorHandler = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.message = err.message || 'Internal Server Error';

    // Wrong MongoDB ID error
    if (err.name === 'CastError') {
        err.statusCode = 400;
        err.message = `Invalid ID: ${err.path}`;
    }

    // Mongoose duplicate key error
    if (err.code === 11000) {
        err.statusCode = 400;
        err.message = `Duplicate field: ${Object.keys(err.keyValue)[0]}`;
    }

    // JWT token expired
    if (err.name === 'TokenExpiredError') {
        err.statusCode = 401;
        err.message = 'Token expired, please login again';
    }

    // JWT invalid token
    if (err.name === 'JsonWebTokenError') {
        err.statusCode = 401;
        err.message = 'Invalid token, please login again';
    }

    // Development vs Production error response
    if (process.env.NODE_ENV === 'development') {
        return res.status(err.statusCode).json({
            success: false,
            error: {
                message: err.message,
                statusCode: err.statusCode,
                stack: err.stack,
            },
        });
    }

    // Production - hide sensitive error details
    return res.status(err.statusCode).json({
        success: false,
        error: {
            message: err.message,
            statusCode: err.statusCode,
        },
    });
};

module.exports = { AppError, catchAsync, errorHandler };
