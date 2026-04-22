/**
 * Application Constants
 */

module.exports = {
    // HTTP Status Codes
    STATUS_CODES: {
        OK: 200,
        CREATED: 201,
        BAD_REQUEST: 400,
        UNAUTHORIZED: 401,
        FORBIDDEN: 403,
        NOT_FOUND: 404,
        CONFLICT: 409,
        INTERNAL_ERROR: 500,
    },

    // Error Messages
    ERRORS: {
        INVALID_INPUT: 'Invalid input provided',
        ROUTE_NOT_FOUND: 'Route not found',
        ENGINE_ERROR: 'C++ Optimization engine error',
        DB_ERROR: 'Database error',
        INVALID_COORDINATES: 'Invalid coordinates provided',
        MINIMUM_STOPS: 'At least 2 stops are required',
        INTERNAL_ERROR: 'Internal server error',
    },

    // Success Messages
    SUCCESS: {
        ROUTE_OPTIMIZED: 'Route optimized successfully',
        ROUTE_SAVED: 'Route saved successfully',
        HISTORY_FETCHED: 'History fetched successfully',
    },

    // Route Optimization
    OPTIMIZATION: {
        MIN_STOPS: 2,
        MIN_TSP_STOPS: 3,
        MAX_STOPS: 1000,
        EARTH_RADIUS_KM: 6371.0,
    },

    // Algorithms
    ALGORITHMS: {
        DIJKSTRA: 'dijkstra',
        TSP: 'tsp',
    },

    // API Endpoints
    API: {
        OPTIMIZE: '/api/route/optimize',
        TSP: '/api/route/tsp',
        SAVE: '/api/route/save',
        HISTORY: '/api/route/history',
    },
};
