const express = require('express');
const app = express();
const profileRoutes = require('./routes/profileRoutes');

//middleware
app.use(express.json());

//profile routes
app.use('/api/profiles', profileRoutes);

//home routes
app.get('/', (req, res) => {
    res.send("Personal portfolio management system API");
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});