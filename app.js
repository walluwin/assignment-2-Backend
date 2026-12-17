const express = require('express');
const app = express();

//middleware
app.use(express.json());

app.get('/', (req, res) => {
    res.send("Personal portfolio management system API");
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});