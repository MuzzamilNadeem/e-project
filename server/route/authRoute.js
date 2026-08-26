import express from "express";
import authController from "../controller/authController.js";

const authRoute = express.Router();

authRoute.post("/register", authController.register);
authRoute.post("/login", authController.login);
authRoute.post("/forgot-password", authController.forgotPassword);
authRoute.post("/reset-password", authController.resetPassword);
authRoute.put("/profile/:id", authController.updateProfile);
authRoute.get("/exhibitors", authController.getExhibitors);

export default authRoute;