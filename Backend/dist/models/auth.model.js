import mongoose from "mongoose";
const authSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: false
    },
    number: {
        type: Number,
        required: false
    }
}, { timestamps: true });
const authModel = mongoose.model("authModel", authSchema);
export default authModel;
//# sourceMappingURL=auth.model.js.map