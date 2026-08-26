import express from "express";
import scheduleController from "../controller/scheduleController.js";


const scheduleRoute = express.Router();

scheduleRoute.post("/addsession", scheduleController.addSchedule);
scheduleRoute.get("/getsession", scheduleController.getSchedule);
scheduleRoute.put("/updatesession/:id" , scheduleController.updateSchedule);
scheduleRoute.delete("/deletesession/:id" , scheduleController.deleteSchedule);

export default scheduleRoute;