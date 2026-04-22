// Loading the native binary we just built
const routeEngine = require('../../core/build/Release/route_engine.node');

const getOptimalPath = (stops, startId, endId) => {
    try {
        // Calling our C++ function directly!
        const path = routeEngine.findShortestPath(stops, startId, endId);
        console.log(path);
        return path;
    } catch (err) {
        console.error("C++ Engine Error:", err);
        return null;
    }
};

const solveTSPPath = (stops, startId) => {
    try {
        const path = routeEngine.solveTSP(stops, startId);
        console.log(path);
        return path;
    } catch (err) {
        console.error("C++ TSP Engine Error:", err);
        return null;
    }
};

module.exports = { getOptimalPath, solveTSPPath };