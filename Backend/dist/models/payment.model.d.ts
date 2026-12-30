import mongoose, { Schema } from "mongoose";
declare const _default: mongoose.Model<{
    itemId: mongoose.Types.ObjectId;
    buyerId: mongoose.Types.ObjectId;
    ownerId: mongoose.Types.ObjectId;
    amount: number;
    paymentMethod: "UPI";
    transactionId?: string | null;
    paymentScreenshot?: string | null;
    status: "cancelled" | "pending" | "rejected" | "submitted" | "verified";
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    itemId: mongoose.Types.ObjectId;
    buyerId: mongoose.Types.ObjectId;
    ownerId: mongoose.Types.ObjectId;
    amount: number;
    paymentMethod: "UPI";
    transactionId?: string | null;
    paymentScreenshot?: string | null;
    status: "cancelled" | "pending" | "rejected" | "submitted" | "verified";
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    itemId: mongoose.Types.ObjectId;
    buyerId: mongoose.Types.ObjectId;
    ownerId: mongoose.Types.ObjectId;
    amount: number;
    paymentMethod: "UPI";
    transactionId?: string | null;
    paymentScreenshot?: string | null;
    status: "cancelled" | "pending" | "rejected" | "submitted" | "verified";
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    itemId: mongoose.Types.ObjectId;
    buyerId: mongoose.Types.ObjectId;
    ownerId: mongoose.Types.ObjectId;
    amount: number;
    paymentMethod: "UPI";
    transactionId?: string | null;
    paymentScreenshot?: string | null;
    status: "cancelled" | "pending" | "rejected" | "submitted" | "verified";
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    itemId: mongoose.Types.ObjectId;
    buyerId: mongoose.Types.ObjectId;
    ownerId: mongoose.Types.ObjectId;
    amount: number;
    paymentMethod: "UPI";
    transactionId?: string | null;
    paymentScreenshot?: string | null;
    status: "cancelled" | "pending" | "rejected" | "submitted" | "verified";
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    itemId: mongoose.Types.ObjectId;
    buyerId: mongoose.Types.ObjectId;
    ownerId: mongoose.Types.ObjectId;
    amount: number;
    paymentMethod: "UPI";
    transactionId?: string | null;
    paymentScreenshot?: string | null;
    status: "cancelled" | "pending" | "rejected" | "submitted" | "verified";
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    itemId: mongoose.Types.ObjectId;
    buyerId: mongoose.Types.ObjectId;
    ownerId: mongoose.Types.ObjectId;
    amount: number;
    paymentMethod: "UPI";
    transactionId?: string | null;
    paymentScreenshot?: string | null;
    status: "cancelled" | "pending" | "rejected" | "submitted" | "verified";
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    itemId: mongoose.Types.ObjectId;
    buyerId: mongoose.Types.ObjectId;
    ownerId: mongoose.Types.ObjectId;
    amount: number;
    paymentMethod: "UPI";
    transactionId?: string | null;
    paymentScreenshot?: string | null;
    status: "cancelled" | "pending" | "rejected" | "submitted" | "verified";
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;
export default _default;
//# sourceMappingURL=payment.model.d.ts.map