import express from 'express';
import analyticsController from '../controller/analyticsController.js';

const analyticsRoute = express.Router();

analyticsRoute.get('/analytics/stats', analyticsController.getStats);

export default analyticsRoute;
