import express from 'express'
import authRouter from './routes/authRouter.js';
import whiteboardRouter from './routes/whiteboardRouter.js';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import {connectDB} from './lib/db.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// middlewares
app.use(express.json()); 
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:5173', 
    credentials: true, // allow cookies to be sent
}));

// middleware calling routes
app.use('/api/auth', authRouter);
app.use('/api/whiteboard', whiteboardRouter);

app.listen(PORT, () =>{
    connectDB();
    console.log(`server is running on port ${PORT}`);
})