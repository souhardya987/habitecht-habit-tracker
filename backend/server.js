
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');


connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); 
// Define Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/habits', require('./routes/habits'));

const PORT = process.env.PORT || 5000;
require('./services/cronJobs');

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));