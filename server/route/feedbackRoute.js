import express from 'express';
import feedbackController from '../controller/feedbackController.js';

const feedbackRoute = express.Router();

feedbackRoute.post('/feedback', feedbackController.submit);
feedbackRoute.get('/feedback', feedbackController.getAll);

export default feedbackRoute;
