import mongoose, { Schema } from "mongoose";
const paymentSchema = new Schema({
    itemId: {
        type: Schema.Types.ObjectId,
        ref: "Item",
        required: true
    },
    buyerId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    ownerId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    paymentMethod: {
        type: String,
        enum: ["UPI"],
        default: "UPI"
    },
    transactionId: {
        type: String
    },
    paymentScreenshot: {
        type: String
    },
    status: {
        type: String,
        enum: [
            "pending",
            "submitted",
            "verified",
            "rejected",
            "cancelled"
        ],
        default: "pending"
    }
}, {
    timestamps: true
});
export default mongoose.model("Payment", paymentSchema);
//# sourceMappingURL=payment.model.js.map