require('dotenv').config();

// Validate required environment variables
const requiredEnvVars = [
    'MONGODB_URI',
    'PORT',
    'NODE_ENV',
    'JWT_SECRET',
    'SESSION_SECRET',
];

const missing = requiredEnvVars.filter(env => !process.env[env]);
if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
}

module.exports = {
    // Database
    mongodb: {
        uri: process.env.MONGODB_URI,
        user: process.env.MONGODB_USER,
        password: process.env.MONGODB_PASSWORD,
    },

    // Server
    server: {
        port: parseInt(process.env.PORT, 10),
        nodeEnv: process.env.NODE_ENV || 'development',
        isDev: process.env.NODE_ENV === 'development',
        isProd: process.env.NODE_ENV === 'production',
        logLevel: process.env.LOG_LEVEL || 'info',
    },

    // API
    api: {
        prefix: process.env.API_PREFIX || '/api',
        corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    },

    // C++ Engine
    engine: {
        path: process.env.ENGINE_PATH || '../core/build/Release/route_engine.node',
    },

    // Security
    security: {
        jwtSecret: process.env.JWT_SECRET,
        sessionSecret: process.env.SESSION_SECRET,
    },

    // Rate Limiting
    rateLimit: {
        windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) || 900000,
        maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS, 10) || 100,
    },

    // Email (optional)
    email: {
        service: process.env.EMAIL_SERVICE,
        user: process.env.EMAIL_USER,
        password: process.env.EMAIL_PASSWORD,
    },
};
