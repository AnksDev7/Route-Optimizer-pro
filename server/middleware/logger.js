/**
 * Logging Middleware
 * Logs incoming requests and responses
 */

const logger = (req, res, next) => {
    const start = Date.now();
    
    // Log request
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    
    // Capture original res.json to log response
    const originalJson = res.json.bind(res);
    res.json = function(data) {
        const duration = Date.now() - start;
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.path} - ${res.statusCode} (${duration}ms)`);
        return originalJson(data);
    };

    next();
};

// Advanced logger with Winston (optional, for production)
const createLogger = () => {
    try {
        const winston = require('winston');
        
        return winston.createLogger({
            level: process.env.LOG_LEVEL || 'info',
            format: winston.format.json(),
            transports: [
                new winston.transports.File({ filename: 'error.log', level: 'error' }),
                new winston.transports.File({ filename: 'combined.log' }),
            ],
        });
    } catch (err) {
        console.warn('Winston not installed, using console logger');
        return null;
    }
};

module.exports = { logger, createLogger };
