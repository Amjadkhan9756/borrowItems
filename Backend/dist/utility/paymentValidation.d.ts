export type PaymentOption = "UPI" | "Cash" | "Both";
export interface PaymentDetails {
    upiId?: string;
    qrCode?: string;
}
export interface ValidPaymentSelection {
    paymentOption: PaymentOption;
    paymentDetails?: {
        upiId: string;
        qrCode: string;
    };
}
export declare const MAX_PAYMENT_QR_SIZE: number;
export declare const PAYMENT_QR_MIME_TYPES: readonly ["image/png", "image/jpeg", "image/webp"];
export declare function normalizePaymentOption(value: unknown): PaymentOption | null;
export declare function isValidUpiId(value: unknown): value is string;
export declare function parsePaymentDetails(value: unknown): PaymentDetails | null;
export declare function isTrustedPaymentQrUrl(value: unknown): value is string;
export declare function isValidPaymentQrImage(buffer: Buffer, mimeType: string): boolean;
export declare function validatePaymentSelection(optionValue: unknown, detailsValue: unknown): {
    valid: true;
    selection: ValidPaymentSelection;
} | {
    valid: false;
    message: string;
};
//# sourceMappingURL=paymentValidation.d.ts.map