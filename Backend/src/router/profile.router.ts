import express from "express";

import {
    createProfile,
    updateUserProfile,
    getUserUpdateProfile
} from "../controler/profile.controller.js";

import upload from "../middleware/multer.js";

const router = express.Router();

router.get("/profile", createProfile);

router.put(
    "/updateUserProfile",
    upload.single("image"),
    updateUserProfile
);

router.get("/UserUpdateProfile", getUserUpdateProfile);

export default router;