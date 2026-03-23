const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3012;

// Serve static files from the current directory
app.use(express.static(__dirname));

app.get('/health', (req, res) => {
    res.send('OK');
});

app.listen(PORT, () => {
    console.log(`Snake Game running at http://localhost:${PORT}`);
});
