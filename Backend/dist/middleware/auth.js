import jwt from "jsonwebtoken";
export const requireAuth = (req, res, next) => {
    const authorization = req.headers.authorization;
    const token = authorization?.startsWith("Bearer ")
        ? authorization.slice(7)
        : undefined;
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Authentication required"
        });
    }
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        return res.status(500).json({
            success: false,
            message: "JWT_SECRET is not configured"
        });
    }
    try {
        const decoded = jwt.verify(token, secret);
        if (!decoded.userId) {
            throw new Error("Invalid token");
        }
        req.user = { id: decoded.userId };
        next();
    }
    catch {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired authentication token"
        });
    }
};
//# sourceMappingURL=auth.js.map