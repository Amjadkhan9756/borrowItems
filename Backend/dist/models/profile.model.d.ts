import mongoose from "mongoose";
export interface Profile {
    userId: mongoose.Types.ObjectId;
    name: string;
    username: string;
    bio: string;
    profilePicture: string;
    profilePicturePublicId: string;
    profession: string;
    education: Array<{
        school: string;
        degree: string;
        fieldOfStudy: string;
        fieldStudy: string;
    }>;
}
declare const profileModel: mongoose.Model<Profile, {}, {}, {}, mongoose.Document<unknown, {}, Profile, {}, mongoose.DefaultSchemaOptions> & Profile & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, Profile & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export default profileModel;
//# sourceMappingURL=profile.model.d.ts.map