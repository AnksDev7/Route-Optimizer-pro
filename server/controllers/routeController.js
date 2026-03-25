const Route = require('../models/Route');
const { getOptimalPath } = require('../services/optimizer');

exports.optimizeRoute = async (req, res) => {
    try {
        const { stops, startId, endId } = req.body;

        if (!stops || stops.length < 2) {
            return res.status(400).json({ message: "At least two stops are required." });
        }

        // Call our C++ N-API bridge
        const optimizedPathIds = getOptimalPath(stops, startId, endId);

        if (!optimizedPathIds || optimizedPathIds.length === 0) {
            return res.status(500).json({ message: "Route optimization failed in C++ engine." });
        }

        // Map the IDs back to full stop objects for the frontend to render
        const fullPath = optimizedPathIds.map(id =>
            stops.find(stop => stop.id === id)
        );

        res.status(200).json({
            success: true,
            path: fullPath,
            distance: "Calculated by C++ Engine" // We can expand the C++ return to include total distance later
        });
    } catch (error) {
        console.error("Controller Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

exports.saveRoute = async (req, res) => {
    try {
        const { stops, path, name } = req.body;
        const newRoute = new Route({ name, stops, path });
        await newRoute.save();
        res.status(201).json({ success: true, route: newRoute });
    } catch (error) {
        res.status(500).json({ message: "Failed to save route" });
    }
};

exports.getHistory = async (req, res) => {
    try {
        const history = await Route.find().sort({ createdAt: -1 });
        res.status(200).json(history);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch history" });
    }
};