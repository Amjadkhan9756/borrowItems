import mongoose, { Schema, Document } from "mongoose";
const itemsSchema = new mongoose.Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        required: true,
        trim: true,
    },
    Description: {
        type: String,
        required: true,
    },
    condition: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    unit: {
        type: String,
        required: true,
    },
    paymentOption: {
        type: String,
        required: true,
    },
    availability: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    coordinates: {
        type: new Schema({
            latitude: {
                type: Number,
                required: true,
            },
            longitude: {
                type: Number,
                required: true,
            },
        }, { _id: false }),
        required: false,
    },
}, {
    timestamps: true,
});
const items = mongoose.model("items", itemsSchema);
export default items;
//# sourceMappingURL=items.model.js.map