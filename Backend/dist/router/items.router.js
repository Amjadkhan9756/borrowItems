import express from "express";
const router = express.Router();
import itemsController from "../controler/items.controller.js";
import upload from "../middleware/multer.js";
import { requireAuth } from "../middleware/auth.js";
router.post("/createItems", upload.single("image"), requireAuth, itemsController.createItems);
router.get("/getItems", itemsController.getItems);
router.get("/getUserItems", requireAuth, itemsController.getItemsByUserId);
router.put("/updateItems/:id", upload.single("image"), requireAuth, itemsController.updateItems);
router.get("/getUpdatedItems", requireAuth, itemsController.getUpdatedItems);
export default router;
//# sourceMappingURL=items.router.js.map