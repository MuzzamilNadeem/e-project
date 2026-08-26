import express from 'express';
import messageController from '../controller/messageController.js';

const messageRoute = express.Router();

messageRoute.post('/messages', messageController.send);
messageRoute.get('/messages', messageController.getAll);

export default messageRoute;
