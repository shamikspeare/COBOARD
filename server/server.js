import express from 'express'
import { createServer } from 'http';
import { Server } from "socket.io";
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';

import {connectDB} from './lib/db.js';
import authRouter from './routes/authRouter.js';
import whiteboardRouter from './routes/whiteboardRouter.js';
import setupSocketHandlers from './socket/socketHandler.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// server
const httpServer = createServer(app);

//init socket.io
const io = new Server(httpServer, {
  cors: {
    origin: ["http://localhost:5173"],
    credentials: true,
    methods: ["GET", "POST"]
  }
})


// middlewares
app.use(express.json()); 
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:5173', 
    credentials: true, // allow cookies to be sent
}));

// setup socket handlers
setupSocketHandlers(io);

// middleware calling routes
app.use('/api/auth', authRouter);
app.use('/api/whiteboard', whiteboardRouter);

httpServer.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    connectDB();
});