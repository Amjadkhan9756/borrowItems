import express from "express";
import profileController from "../controllers/profile.controller.js";

const route = express.Router();

route.get("/api/auth/profile", profileController);

export default route;