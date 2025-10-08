require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to verify JWT
const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (token == null) return res.sendStatus(401);

    jwt.verify(token, 'your-super-secret-key-that-is-long-and-random', (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

app.use(cors());
app.use(express.json());

// Serve the static files from the React app
app.use(express.static(path.join(__dirname, '..', 'frontend', 'build')));

// A protected API route
app.get('/api/data', verifyToken, (req, res) => {
    res.json({
        message: `Welcome ${req.user.email}! This is protected data from the Node.js server.`
    });
});

// THE PROBLEMATIC CATCH-ALL ROUTE IS NOW GONE

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});
