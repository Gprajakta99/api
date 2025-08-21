const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./db');

const registerRouter = require('./routes/register');
const professionRouter = require('./routes/profession');

dotenv.config();
const app = express();

app.use(express.json());

// serve uploaded images statically
app.use('/uploads', express.static('uploads'));

// Connect Database
connectDB();

// Routes
app.use('/register', registerRouter);
app.use('/profession', professionRouter);

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
