import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

declare global {
    namespace Express {
        interface Request {
            authUserId?: string;
        }
    }
}

const authenticate: RequestHandler = (req, res, next) => {
    const authorization = req.headers.authorization;
    const token = authorization?.startsWith("Bearer ")
        ? authorization.slice("Bearer ".length)
        : undefined;
    const secret = process.env.JWT_SECRET;

    if (!token) {
        res.status(401).json({ message: "Authentication required" });
        return;
    }

    if (!secret) {
        res.status(500).json({ message: "JWT_SECRET is not configured" });
        return;
    }

    try {
        const payload = jwt.verify(token, secret);
        const userId = typeof payload === "object" ? payload.userId : undefined;

        if (typeof userId !== "string" || !mongoose.isValidObjectId(userId)) {
            res.status(401).json({ message: "Invalid authentication token" });
            return;
        }

        req.authUserId = userId;
        next();
    } catch {
        res.status(401).json({ message: "Invalid or expired authentication token" });
    }
};

export default authenticate;
