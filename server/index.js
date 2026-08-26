import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import cors from 'cors';
import dbConnect from './config/db_connection.js';
import scheduleRoute from './route/scheduleRoute.js';
import expoRoute from './route/expoRoute.js';
import authRoute from './route/authRoute.js';
import boothRoute from './route/boothRoute.js';
import feedbackRoute from './route/feedbackRoute.js';
import messageRoute from './route/messageRoute.js';
import analyticsRoute from './route/analyticsRoute.js';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
    }
});

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Attach Socket.io instance to request object for real-time broadcasts
app.use((req, res, next) => {
    req.io = io;
    next();
});

dbConnect();

app.use(scheduleRoute);
app.use(expoRoute);
app.use(authRoute);
app.use("/booth", boothRoute);
app.use(feedbackRoute);
app.use(messageRoute);
app.use(analyticsRoute);

io.on('connection', (socket) => {
    console.log(`Socket client connected: ${socket.id}`);
    
    socket.on('join_channel', (channel) => {
        socket.join(channel);
    });

    socket.on('send_message', (data) => {
        io.emit('receive_message', data);
    });

    socket.on('disconnect', () => {
        console.log(`Socket client disconnected: ${socket.id}`);
    });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`EventSphere Server running on port ${PORT}`);
});