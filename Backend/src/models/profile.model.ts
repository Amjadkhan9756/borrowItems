import mongoose from "mongoose";

interface Profile {
    userId: mongoose.Types.ObjectId;
    bio: string;
    profilePicture: string;
    profilePicturePublicId: string;
    profession:string
}

const profileSchema = new mongoose.Schema<Profile>({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "authModel",
        required: true,
        unique: true,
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
    profession:{
        type:String,
        require:true,

    }
}, { timestamps: true });

const profileModel = mongoose.model("Profile", profileSchema);
export default profileModel;