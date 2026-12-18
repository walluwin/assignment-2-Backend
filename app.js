const express = require('express');
const app = express();
const profileRoutes = require('./routes/profileRoutes');
const errorHandler = require('./middleware/errorHandler');

//middleware
app.use(express.json());

//profile routes
app.use('/api/profiles', profileRoutes);

//home routes
app.get('/', (req, res) => {
    res.send("Personal portfolio management system API");
});

app.get('/test-error', (req, res, next) => {
    const error = new Error('Something went wrong!');
    next(error);
});

//handle unknown routes
app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});