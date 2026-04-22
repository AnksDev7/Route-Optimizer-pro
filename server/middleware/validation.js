/**
 * Validation Middleware
 * Validates request data before processing
 */

const { AppError } = require('./errorHandler');

/**
 * Validate optimization request body
 */
const validateOptimizeRoute = (req, res, next) => {
    const { stops, startId, endId } = req.body;

    // Check if stops exist
    if (!stops || !Array.isArray(stops)) {
        return next(new AppError('Stops must be an array', 400));
    }

    // Check minimum stops
    if (stops.length < 2) {
        return next(new AppError('At least 2 stops are required', 400));
    }

    // Validate each stop
    stops.forEach((stop, index) => {
        if (!stop.id) {
            return next(new AppError(`Stop ${index} missing id`, 400));
        }
        if (typeof stop.lat !== 'number' || typeof stop.lng !== 'number') {
            return next(new AppError(`Stop ${index} has invalid coordinates`, 400));
        }
        if (stop.lat < -90 || stop.lat > 90) {
            return next(new AppError(`Stop ${index} latitude out of range`, 400));
        }
        if (stop.lng < -180 || stop.lng > 180) {
            return next(new AppError(`Stop ${index} longitude out of range`, 400));
        }
    });

    // Check start and end IDs
    if (!startId || !endId) {
        return next(new AppError('startId and endId are required', 400));
    }

    // Verify IDs exist in stops
    const stopIds = stops.map(s => s.id);
    if (!stopIds.includes(startId)) {
        return next(new AppError('startId not found in stops', 400));
    }
    if (!stopIds.includes(endId)) {
        return next(new AppError('endId not found in stops', 400));
    }

    next();
};

/**
 * Validate TSP request body
 */
const validateTSP = (req, res, next) => {
    const { stops, startId } = req.body;

    if (!stops || !Array.isArray(stops)) {
        return next(new AppError('Stops must be an array', 400));
    }

    if (stops.length < 3) {
        return next(new AppError('TSP requires at least 3 stops', 400));
    }

    // Validate each stop
    stops.forEach((stop, index) => {
        if (!stop.id) {
            return next(new AppError(`Stop ${index} missing id`, 400));
        }
        if (typeof stop.lat !== 'number' || typeof stop.lng !== 'number') {
            return next(new AppError(`Stop ${index} has invalid coordinates`, 400));
        }
    });

    if (!startId) {
        return next(new AppError('startId is required', 400));
    }

    const stopIds = stops.map(s => s.id);
    if (!stopIds.includes(startId)) {
        return next(new AppError('startId not found in stops', 400));
    }

    next();
};

/**
 * Validate save route request
 */
const validateSaveRoute = (req, res, next) => {
    const { stops, path, name } = req.body;

    if (!stops || !Array.isArray(stops)) {
        return next(new AppError('Stops must be an array', 400));
    }

    if (!path || !Array.isArray(path)) {
        return next(new AppError('Path must be an array', 400));
    }

    if (!name || typeof name !== 'string') {
        return next(new AppError('Name is required and must be a string', 400));
    }

    next();
};

module.exports = {
    validateOptimizeRoute,
    validateTSP,
    validateSaveRoute,
};
