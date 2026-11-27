
import type { Response } from "express";
import profileModel from "../models/profile.model.js";
import uploadImage from "../utility/uploadImage.js";
import authModel from "../models/auth.model.js";
import type { AuthRequest } from "../middleware/auth.js";

type ProfileUserResponse = {
    id: string;
    name: string;
    email: string;
    username: string;
    profilePicture: string;
    bio: string;
    createdAt: Date;
};

const getProfileUser = async (userId: string): Promise<ProfileUserResponse | null> => {
    const user = await authModel.findById(userId).select("name email createdAt");
    if (!user) {
        return null;
    }

    const profile = await profileModel.findOne({ userId });

    return {
        id: userId,
        name: user.name,
        email: user.email,
        username: profile?.username ?? "",
        profilePicture: profile?.profilePicture ?? "",
        bio: profile?.bio ?? "",
        createdAt: user.createdAt,
    };
};

// create user profile
export const createProfile = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        let profileUser = await getProfileUser(userId);
        if (!profileUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            profile: profileUser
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
    req: AuthRequest,
    res: Response
) => {
    try {
        const { name, username, bio } = req.body as {
            name?: string;
            username?: string;
            bio?: string;
        };
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Authentication required"
            });
        }

        let profile = await profileModel.findOne({ userId });

        if (!profile) {
            profile = await profileModel.create({ userId });
        }

        if (name !== undefined) {
            const trimmedName = name.trim();
            if (!trimmedName || trimmedName.length > 100) {
                return res.status(400).json({
                    success: false,
                    message: "Name must be between 1 and 100 characters"
                });
            }
            await authModel.findByIdAndUpdate(userId, { name: trimmedName });
            profile.name = trimmedName;
        }

        if (username !== undefined) {
            const normalizedUsername = username.trim().toLowerCase();
            if (!/^[a-z0-9._-]{3,40}$/.test(normalizedUsername)) {
                return res.status(400).json({
                    success: false,
                    message: "Username must be 3-40 characters using letters, numbers, dots, underscores, or hyphens"
                });
            }
            profile.username = normalizedUsername;
        }

        if (bio !== undefined) {
            profile.bio = bio;
        }

        if (req.file) {
            const result = await uploadImage(req.file.buffer);
            profile.profilePicture = result.secure_url as string;
        }

        await profile.save();

        const profileUser = await getProfileUser(userId);

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            profile: profileUser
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
    req: AuthRequest,
    res: Response
) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const profile = await getProfileUser(userId);
        if (!profile) {
            return res.status(404).json({
                success: false,
                message: "User not found"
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

