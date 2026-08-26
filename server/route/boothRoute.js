import express from "express";
import boothController from "../controller/boothController.js";

const boothRoute = express.Router();

boothRoute.post("/apply", boothController.apply);
boothRoute.get("/applications", boothController.getAll);
boothRoute.patch("/applications/:id/approve", boothController.approve);
boothRoute.patch("/applications/:id/reject", boothController.reject);
boothRoute.patch("/applications/:id/assign", boothController.assignBooth);
boothRoute.patch("/applications/:id/unassign", boothController.unassignBooth);
boothRoute.patch("/applications/:id/details", boothController.updateDetails);
boothRoute.delete("/applications/:id", boothController.deleteBooth);

export default boothRoute;      