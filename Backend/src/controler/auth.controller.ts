
import authModel from '../models/auth.model.js';
import type { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { oauth2client } from '../Config/googleConfig.js';

interface RegisterUserTypes {
    name: string;
    email: string;
    password: string;
    number: string;
}

const disposableEmailDomains = new Set([
    "10minutemail.com",
    "disposablemail.com",
    "getnada.com",
    "guerrillamail.com",
    "mailinator.com",
    "temp-mail.org",
    "throwawaymail.com",
    "yopmail.com"
]);

const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const isDisposableEmail = (email: string) => {
    const domain = email.split("@")[1]?.toLowerCase();
    return domain !== undefined && disposableEmailDomains.has(domain);
};

 const registerUser = async (
    req: Request<{}, {}, RegisterUserTypes>,
    res: Response
) => {
    try {
        const { name, password } = req.body;
        const email = typeof req.body.email === "string"
            ? req.body.email.trim().toLowerCase()
            : "";
        const secret = process.env.JWT_SECRET;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, email, and password are required"
            });
        }

        if (!isValidEmail(email)) {
            return res.status(400).json({
                message: "Please provide a valid email address"
            });
        }

        if (isDisposableEmail(email)) {
            return res.status(400).json({
                message: "Please use a non-temporary email address"
            });
        }

        if (typeof password !== "string" || password.length < 8 || !/[A-Za-z]/.test(password)) {
            return res.status(400).json({
                message: "Password must be at least 8 characters and include at least one letter"
            });
        }

        if (!secret) {
            return res.status(500).json({
                message: "JWT_SECRET is not configured"
            });
        }

        const user = await authModel.findOne({ email });

        if (user) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        const hashPassword = await bcrypt.hash(password, 12);

        const newUser = new authModel({
            name,
            email,
            password: hashPassword
        });

        await newUser.save();

        // Generate JWT Token
        const token = jwt.sign(
            { userId: newUser._id },
            secret,
            { expiresIn: '7d' }
        );

        return res.status(201).json({
            message: "User registered successfully",
            token,
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

export const loginUser = async (
    req: Request<{}, {}, { email?: string; password?: string }>,
    res: Response
) => {
    try {
        const { password } = req.body;
        const email = typeof req.body.email === "string"
            ? req.body.email.trim().toLowerCase()
            : "";

        if (!email || typeof password !== "string" || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        if (!isValidEmail(email)) {
            return res.status(400).json({
                message: "Please provide a valid email address"
            });
        }

        const secret = process.env.JWT_SECRET;
        if (!secret) {
            return res.status(500).json({
                message: "JWT_SECRET is not configured"
            });
        }

        const user = await authModel.findOne({ email });
        if (!user?.password || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { userId: user._id },
            secret,
            { expiresIn: '7d' }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

interface GoogleProfile {
    email?: string;
    name?: string;
    verified_email?: boolean;
}

const getGoogleOAuthErrorCode = (error: unknown): string | undefined => {
    if (typeof error !== "object" || error === null || !("response" in error)) {
        return undefined;
    }

    const response = error.response;
    if (typeof response !== "object" || response === null || !("data" in response)) {
        return undefined;
    }

    const data = response.data;
    if (typeof data !== "object" || data === null || !("error" in data)) {
        return undefined;
    }

    return typeof data.error === "string" ? data.error : undefined;
};

export const loginWithGoogle = async (
    req: Request<{}, {}, { code?: string }>,
    res: Response
) => {
    const { code } = req.body;
    if (!code) {
        return res.status(400).json({
            message: "Authorization code is required"
        });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
        return res.status(500).json({
            message: "JWT_SECRET is not configured"
        });
    }

    try {
        const { tokens } = await oauth2client.getToken(code);
        if (!tokens.access_token) {
            return res.status(401).json({
                message: "Google authorization failed"
            });
        }

        const profileResponse = await fetch(
            'https://www.googleapis.com/oauth2/v2/userinfo',
            {
                headers: {
                    Authorization: `Bearer ${tokens.access_token}`
                }
            }
        );
        if (!profileResponse.ok) {
            return res.status(401).json({
                message: "Google authorization failed"
            });
        }
        const profile: GoogleProfile = await profileResponse.json();

        if (!profile.email || profile.verified_email !== true) {
            return res.status(401).json({
                message: "A verified Google email is required"
            });
        }

        const email = profile.email.toLowerCase();
        let user = await authModel.findOne({ email });
        if (!user) {
            user = await authModel.create({
                name: profile.name?.trim() || email,
                email
            });
        }

        const token = jwt.sign(
            { userId: user._id },
            secret,
            { expiresIn: '7d' }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        const errorCode = getGoogleOAuthErrorCode(error);
        console.error(
            "Google OAuth login failed:",
            error instanceof Error ? `${error.name}: ${error.message}` : "Unknown error"
        );

        if (errorCode === "invalid_client") {
            return res.status(500).json({
                message: "The Google OAuth client secret is invalid. Update GOOGLE_CLIENT_SECRET in Backend/.env with the secret for this client ID, then restart the backend."
            });
        }

        return res.status(500).json({
            message: "Unable to complete Google login"
        });
    }
};

export const signOut = async (req: Request, res: Response) => {
    try {
        return res.status(200).json({
            message: "signOut successFully"
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

export default registerUser;