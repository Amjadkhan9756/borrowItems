export const MAX_PAYMENT_QR_SIZE = 2 * 1024 * 1024;
export const PAYMENT_QR_MIME_TYPES = [
    "image/png",
    "image/jpeg",
    "image/webp",
];
function isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
export function normalizePaymentOption(value) {
    if (value === "UPI" || value === "Cash" || value === "Both") {
        return value;
    }
    if (value === "online") {
        return "UPI";
    }
    if (value === "offline") {
        return "Cash";
    }
    return null;
}
export function isValidUpiId(value) {
    return (typeof value === "string" &&
        value.length <= 256 &&
        /^[A-Za-z0-9][A-Za-z0-9._-]{1,254}@[A-Za-z][A-Za-z0-9.-]{1,63}$/.test(value));
}
export function parsePaymentDetails(value) {
    let details = value;
    if (typeof details === "string") {
        try {
            details = JSON.parse(details);
        }
        catch {
            return null;
        }
    }
    if (details === undefined || details === null || details === "") {
        return {};
    }
    if (!isRecord(details)) {
        return null;
    }
    if ((details.upiId !== undefined && typeof details.upiId !== "string") ||
        (details.qrCode !== undefined && typeof details.qrCode !== "string")) {
        return null;
    }
    const upiId = typeof details.upiId === "string" ? details.upiId.trim() : undefined;
    const qrCode = typeof details.qrCode === "string" ? details.qrCode.trim() : undefined;
    if ((upiId !== undefined && upiId.length > 256) ||
        (qrCode !== undefined && qrCode.length > 2048)) {
        return null;
    }
    return {
        ...(upiId ? { upiId } : {}),
        ...(qrCode ? { qrCode } : {}),
    };
}
export function isTrustedPaymentQrUrl(value) {
    if (typeof value !== "string") {
        return false;
    }
    try {
        const url = new URL(value);
        const pathSegments = url.pathname.split("/");
        return (url.protocol === "https:" &&
            url.hostname === "res.cloudinary.com" &&
            pathSegments.includes("borrowItems") &&
            pathSegments.includes("payment-qr"));
    }
    catch {
        return false;
    }
}
export function isValidPaymentQrImage(buffer, mimeType) {
    if (mimeType !== "image/jpeg" &&
        mimeType !== "image/png" &&
        mimeType !== "image/webp") {
        return false;
    }
    if (mimeType === "image/jpeg") {
        return buffer.length >= 3 &&
            buffer[0] === 0xff &&
            buffer[1] === 0xd8 &&
            buffer[2] === 0xff;
    }
    if (mimeType === "image/png") {
        return buffer.length >= 8 &&
            buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    }
    return buffer.length >= 12 &&
        buffer.toString("ascii", 0, 4) === "RIFF" &&
        buffer.toString("ascii", 8, 12) === "WEBP";
}
export function validatePaymentSelection(optionValue, detailsValue) {
    const paymentOption = normalizePaymentOption(optionValue);
    if (!paymentOption) {
        return { valid: false, message: "Choose a valid payment option" };
    }
    const paymentDetails = parsePaymentDetails(detailsValue);
    if (!paymentDetails) {
        return { valid: false, message: "Payment details are invalid" };
    }
    if (paymentOption === "Cash") {
        return {
            valid: true,
            selection: { paymentOption },
        };
    }
    if (!isValidUpiId(paymentDetails.upiId)) {
        return {
            valid: false,
            message: "Enter a valid UPI ID, such as name@bank",
        };
    }
    if (!isTrustedPaymentQrUrl(paymentDetails.qrCode)) {
        return {
            valid: false,
            message: "Upload a valid payment QR image before publishing",
        };
    }
    return {
        valid: true,
        selection: {
            paymentOption,
            paymentDetails: {
                upiId: paymentDetails.upiId,
                qrCode: paymentDetails.qrCode,
            },
        },
    };
}
//# sourceMappingURL=paymentValidation.js.map