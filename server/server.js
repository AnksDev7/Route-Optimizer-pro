const express = require('express');
const cors = require('cors');
const routeRoutes = require('./routes/routeRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/route', routeRoutes);

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`🧠 C++ Optimization Engine Linked.`);
});