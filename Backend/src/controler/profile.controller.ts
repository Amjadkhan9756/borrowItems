
import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import userModel from "../models/user.model.js";
import profileModel from "../models/profile.model.js";

const profileController = async (req: Request, res: Response) => {
    try {
        // 1. Get token from request body
        const { token } = req.body;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token is required"
            });
        }

        // 2. Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET as string
        ) as jwt.JwtPayload;

        // 3. Check email in decoded token
        if (!decoded.email) {
            return res.status(401).json({
                success: false,
                message: "Invalid token payload"
            });
        }

        // 4. Find user using email
        const user = await userModel.findOne({
            email: decoded.email
        }).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // 5. Find profile using userId
        let profile = await profileModel.findOne({
            userId: user._id
        });

        // 6. Create profile if not found
        if (!profile) {
            profile = await profileModel.create({
                userId: user._id,
                bio: "",
                profilePicture: "",
                skills: [],
                socialLinks: {}
            });
        }

        // 7. Send response
        return res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            user,
            profile
        });

    } catch (error) {
        console.error("Profile Controller Error:", error);

        if (
            error instanceof jwt.JsonWebTokenError ||
            error instanceof jwt.TokenExpiredError
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired token"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export default profileController;
