
import type { Request, Response } from "express";
import profileModel from "../models/profile.model.js";
import uploadImage from "../utility/uploadImage.js";

// create user profile
export const createProfile = async (req: Request, res: Response) => {
    try {
        const userId = req.user.id;

        const profile = await profileModel.findOne({ userId });

        if (!profile) {
            return res.status(404).json({
                success: false,
                message: "Profile not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            profile
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


// Update user profile
export const updateUserProfile = async (
    req: Request,
    res: Response
) => {
    try {
        const { name, bio } = req.body;
        const userId = req.user.id;

        let profile = await profileModel.findOne({ userId });

        if (!profile) {
            profile = await profileModel.create({ userId });
        }

        if (name !== undefined) {
            profile.name = name;
        }

        if (bio !== undefined) {
            profile.bio = bio;
        }

        if (req.file) {
            const result = await uploadImage(req.file.buffer);
            profile.profilePicture = result.secure_url;
        }

        await profile.save();

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            profile
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


// Get updated profile
export const getUserUpdateProfile = async (
    req: Request,
    res: Response
) => {
    try {
        const userId = req.user.id;

        const profile = await profileModel.findOne({ userId });

        if (!profile) {
            return res.status(404).json({
                success: false,
                message: "Profile not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile found successfully",
            profile
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

