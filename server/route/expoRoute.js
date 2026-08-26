import express from "express";
import expoController from "../controller/expoController.js";
import upload from "../middleware/imageMiddleware.js";


const expoRoute = express.Router();

expoRoute.post("/addexpo", upload.single("image") , expoController.addExpo);
expoRoute.get("/getexpo", expoController.getExpo);
expoRoute.put("/updateexpo/:id" , expoController.updateExpo);
expoRoute.delete("/deleteexpo/:id" , expoController.deleteExpo);

export default expoRoute;