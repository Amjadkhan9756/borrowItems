import express from "express";
import paymentController from "../controler/payment.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { uploadPaymentQr } from "../middleware/multer.js";
const router = express.Router();
router.post("/upload-qr", requireAuth, uploadPaymentQr, paymentController.uploadQr);
export default router;
//# sourceMappingURL=payment.router.js.map