import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import connectDB from './config/dbConnect.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4001;
const allowedOrigins = [
    'http://localhost:3000',
    'http://localhost:3000/employee',
    'http://localhost:3000/dashboard',
    'http://localhost:3000/createEmployee',
    'http://localhost:3000/updateEmployee',
];
const corsOptions = {
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    methods: 'GET, HEAD, PUT, PATCH, POST, DELETE',
    credentials: true,
    optionsSusseccStatus:204
};

// Middleware
app.use(express.json());
app.use(cors(corsOptions));

// Routes
app.use('/api/auth', authRoutes);

// Connect to DB and start server
connectDB().then(() => {
    app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    });
});