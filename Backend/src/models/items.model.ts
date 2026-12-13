
import mongoose from "mongoose";

interface item {
    userId: mongoose.Types.ObjectId;
    name: string;
    Description: string;
    image: string;
    condition: string;
    price: string;
    unit: string;
    paymentOption: string;
    availability: string;
    location: string;
    category: string;
}

const itemsSchema = new mongoose.Schema<item>({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "authModel",
        required: true,
    },
    name: {
        type: String,
        required: true
    },
    Description: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    paymentOption: {
        type: String,
        required: true
    },
    price: {
        type: String,
        required: true
    },
    unit: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    condition: {
        type: String,
        required: true
    },
    availability: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    }
}, { timestamps: true });

const items = mongoose.model("items", itemsSchema);

export default items;
