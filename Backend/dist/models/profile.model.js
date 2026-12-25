import mongoose from "mongoose";
const educationSchema = new mongoose.Schema({
    school: {
        type: String,
        default: '',
    },
    degree: {
        type: String,
        default: '',
    },
    fieldOfStudy: {
        type: String,
        default: ''
    },
    fieldStudy: {
        type: String,
        default: ''
    }
});
const profileSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "authModel",
        required: true,
        unique: true,
    },
    name: {
        type: String,
        default: "",
        trim: true,
        maxlength: 100,
    },
    username: {
        type: String,
        default: "",
        trim: true,
        lowercase: true,
        maxlength: 40,
    },
    bio: {
        type: String,
        default: "",
        maxlength: 500,
    },
    profilePicture: {
        type: String,
        default: "",
    },
    profilePicturePublicId: {
        type: String,
        default: "",
    },
    education: {
        type: [educationSchema],
        default: []
    },
    profession: {
        type: String,
        require: true,
    }
}, { timestamps: true });
const profileModel = mongoose.model("Profile", profileSchema);
export default profileModel;
//# sourceMappingURL=profile.model.js.map