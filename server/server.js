const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// Load configuration
const config = require('./config');
const routeRoutes = require('./routes/routeRoutes');
const { logger } = require('./middleware/logger');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(logger);
app.use(cors({
    origin: config.api.corsOrigin,
    credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Request ID middleware for tracking
app.use((req, res, next) => {
    req.id = Date.now();
    next();
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        success: true,
        message: 'Server is healthy',
        timestamp: new Date().toISOString(),
    });
});

// MongoDB Connection
mongoose.connect(config.mongodb.uri)
    .then(() => {
        console.log('📊 Connected to MongoDB');
    })
    .catch(err => {
        console.error('❌ MongoDB connection error:', err.message);
        process.exit(1);
    });

// Routes
app.use(config.api.prefix + '/route', routeRoutes);

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
        path: req.path,
    });
});

// Error Handling Middleware (must be last)
app.use(errorHandler);

// Start Server
const PORT = config.server.port;
const server = app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📊 Database: ${config.mongodb.uri}`);
    console.log(`🧠 C++ Optimization Engine: ${config.engine.path}`);
    console.log(`🌍 CORS Origin: ${config.api.corsOrigin}`);
    console.log(`📝 Environment: ${config.server.nodeEnv}`);
});

// Graceful Shutdown
process.on('SIGTERM', () => {
    console.log('🛑 SIGTERM received, shutting down gracefully');
    server.close(() => {
        console.log('Server closed');
        mongoose.connection.close(false, () => {
            console.log('MongoDB connection closed');
            process.exit(0);
        });
    });
});