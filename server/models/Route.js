const mongoose = require('mongoose');

const RouteSchema = new mongoose.Schema({
    name: { type: String, default: () => `Route ${new Date().toLocaleTimeString()}` },
    stops: [{
        id: String,
        lat: Number,
        lng: Number
    }],
    path: [{
        lat: Number,
        lng: Number
    }],
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Route', RouteSchema);