import express from "express";
import { createProfile, updateUserProfile, getUserUpdateProfile } from "../controler/profile.controller.js";
import upload from "../middleware/multer.js";
import { requireAuth } from "../middleware/auth.js";
const router = express.Router();
router.get("/profile", requireAuth, createProfile);
router.put("/updateUserProfile", requireAuth, upload.single("image"), updateUserProfile);
router.get("/UserUpdateProfile", requireAuth, getUserUpdateProfile);
export default router;
//# sourceMappingURL=profile.router.js.map