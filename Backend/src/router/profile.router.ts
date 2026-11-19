import express from "express";
import {createProfile,updateUserProfile} from "../controllers/profile.controller.js";
import upload from "../middleware/multer.js";
import { getUserUpdateProfile } from "../controler/profile.controller.js";
const router = express.Router();

router.get("/profile", createProfile);
router.put(
    "/updateUserProfile",
    upload.single("image"),
    updateUserProfile
);
router.get("/UserUpdateProfile",getUserUpdateProfile)
export default router;