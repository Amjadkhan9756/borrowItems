import uploadImage from "../utility/uploadImage.js";
import { isTrustedPaymentQrUrl, isValidPaymentQrImage, MAX_PAYMENT_QR_SIZE, } from "../utility/paymentValidation.js";
export const uploadQr = async (req, res) => {
    if (!req.user?.id) {
        return res.status(401).json({
            success: false,
            message: "Authentication required",
        });
    }
    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "Choose a payment QR image to upload",
        });
    }
    if (req.file.size > MAX_PAYMENT_QR_SIZE ||
        !isValidPaymentQrImage(req.file.buffer, req.file.mimetype)) {
        return res.status(400).json({
            success: false,
            message: "Choose a valid PNG, JPEG, or WebP QR image under 2 MB",
        });
    }
    try {
        const uploadedQr = await uploadImage(req.file.buffer, "borrowItems/payment-qr");
        if (!isTrustedPaymentQrUrl(uploadedQr.secure_url)) {
            console.error("Cloudinary returned an unexpected payment QR URL");
            return res.status(502).json({
                success: false,
                message: "Could not securely store the payment QR. Please try again.",
            });
        }
        return res.status(201).json({
            success: true,
            qrCodeUrl: uploadedQr.secure_url,
            message: "Payment QR uploaded successfully",
        });
    }
    catch (error) {
        console.error("Failed to upload payment QR:", error);
        return res.status(502).json({
            success: false,
            message: "Could not upload the payment QR. Please try again.",
        });
    }
};
export default { uploadQr };
//# sourceMappingURL=payment.controller.js.map