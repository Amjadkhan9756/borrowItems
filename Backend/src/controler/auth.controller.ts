
import authModel from '../models/auth.model.js';
import type { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

interface RegisterUserTypes {
    name: string;
    email: string;
    password: string;
    number: string;
}

 const registerUser = async (
    req: Request<{}, {}, RegisterUserTypes>,
    res: Response
) => {
    try {
        const { name, email, password } = req.body;
        const secret = process.env.JWT_SECRET;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, email, and password are required"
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
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const secret = process.env.JWT_SECRET;
        if (!secret) {
            return res.status(500).json({
                message: "JWT_SECRET is not configured"
            });
        }

        const user = await authModel.findOne({ email });
        if (!user || !(await bcrypt.compare(password, user.password))) {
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

export default registerUser;