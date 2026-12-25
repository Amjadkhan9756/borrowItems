import express from "express";
import registerUser, { loginUser, loginWithGoogle } from "../controler/auth.controller.js";
import { signOut } from "../controler/auth.controller.js";
const router = express.Router();
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/google", loginWithGoogle);
router.post("/logout", signOut);
export default router;
//# sourceMappingURL=auth.router.js.map