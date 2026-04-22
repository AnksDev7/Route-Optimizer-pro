const Route = require('../models/Route');
const { getOptimalPath, solveTSPPath } = require('../services/optimizer');
const { AppError, catchAsync } = require('../middleware/errorHandler');
const { ERRORS, SUCCESS, OPTIMIZATION } = require('../constants');

exports.optimizeTSP = catchAsync(async (req, res, next) => {
    const { stops, startId } = req.body;

    if (stops.length < OPTIMIZATION.MIN_TSP_STOPS) {
        return next(new AppError(
            `TSP optimization requires at least ${OPTIMIZATION.MIN_TSP_STOPS} stops`,
            400
        ));
    }

    // Call the C++ Greedy TSP Heuristic
    const optimizedOrderIds = solveTSPPath(stops, startId);

    if (!optimizedOrderIds || optimizedOrderIds.length === 0) {
        return next(new AppError(ERRORS.ENGINE_ERROR, 500));
    }

    // Reorder the full stop objects based on the C++ result
    const orderedStops = optimizedOrderIds.map(id =>
        stops.find(stop => stop.id === id)
    );

    res.status(200).json({
        success: true,
        message: SUCCESS.ROUTE_OPTIMIZED,
        orderedPath: orderedStops,
        stopCount: orderedStops.length,
        algorithm: 'Greedy TSP Heuristic',
    });
});


exports.optimizeRoute = catchAsync(async (req, res, next) => {
    const { stops, startId, endId } = req.body;

    if (stops.length < OPTIMIZATION.MIN_STOPS) {
        return next(new AppError(ERRORS.MINIMUM_STOPS, 400));
    }

    // Call our C++ N-API bridge
    const optimizedPathIds = getOptimalPath(stops, startId, endId);

    if (!optimizedPathIds || optimizedPathIds.length === 0) {
        return next(new AppError(ERRORS.ENGINE_ERROR, 500));
    }

    // Map the IDs back to full stop objects
    const fullPath = optimizedPathIds.map(id =>
        stops.find(stop => stop.id === id)
    );

    res.status(200).json({
        success: true,
        message: SUCCESS.ROUTE_OPTIMIZED,
        path: fullPath,
        distance: 'Calculated by C++ Engine',
        algorithm: 'Dijkstra\'s Algorithm',
    });
});

exports.saveRoute = catchAsync(async (req, res, next) => {
    const { stops, path, name } = req.body;
    
    const newRoute = new Route({
        name,
        stops,
        path,
    });
    
    await newRoute.save();
    
    res.status(201).json({
        success: true,
        message: SUCCESS.ROUTE_SAVED,
        route: newRoute,
    });
});

exports.getHistory = catchAsync(async (req, res, next) => {
    const history = await Route.find()
        .sort({ createdAt: -1 })
        .limit(50);
    
    res.status(200).json({
        success: true,
        message: SUCCESS.HISTORY_FETCHED,
        count: history.length,
        data: history,
    });
});