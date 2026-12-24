import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import jwt from "jsonwebtoken";
import { requireAuth } from "../src/middleware/auth.ts";

const originalJwtSecret = process.env.JWT_SECRET;
const testSecret = "auth-middleware-test-secret";

afterEach(() => {
    if (originalJwtSecret === undefined) {
        delete process.env.JWT_SECRET;
    } else {
        process.env.JWT_SECRET = originalJwtSecret;
    }
});

const callRequireAuth = (authorization) => {
    const req = { headers: {} };
    if (authorization !== undefined) {
        req.headers.authorization = authorization;
    }

    const result = {
        statusCode: undefined,
        body: undefined,
        nextCalled: false
    };
    const res = {
        status(statusCode) {
            result.statusCode = statusCode;
            return this;
        },
        json(body) {
            result.body = body;
            return this;
        }
    };

    requireAuth(req, res, () => {
        result.nextCalled = true;
    });

    return { req, result };
};

test("rejects requests without a Bearer token", () => {
    process.env.JWT_SECRET = testSecret;
    const { result } = callRequireAuth(undefined);

    assert.equal(result.statusCode, 401);
    assert.deepEqual(result.body, {
        success: false,
        message: "Authentication required"
    });
    assert.equal(result.nextCalled, false);
});

test("rejects invalid and expired tokens", () => {
    process.env.JWT_SECRET = testSecret;
    const expiredToken = jwt.sign({ userId: "user-123" }, testSecret, {
        expiresIn: -1
    });

    for (const token of ["not-a-jwt", expiredToken]) {
        const { result } = callRequireAuth(`Bearer ${token}`);

        assert.equal(result.statusCode, 401);
        assert.deepEqual(result.body, {
            success: false,
            message: "Invalid or expired authentication token"
        });
        assert.equal(result.nextCalled, false);
    }
});

test("sets the authenticated user and continues for a valid token", () => {
    process.env.JWT_SECRET = testSecret;
    const token = jwt.sign({ userId: "user-123" }, testSecret);
    const { req, result } = callRequireAuth(`Bearer ${token}`);

    assert.deepEqual(req.user, { id: "user-123" });
    assert.equal(result.nextCalled, true);
    assert.equal(result.statusCode, undefined);
});

test("returns a server error when the JWT secret is not configured", () => {
    delete process.env.JWT_SECRET;
    const token = jwt.sign({ userId: "user-123" }, testSecret);
    const { result } = callRequireAuth(`Bearer ${token}`);

    assert.equal(result.statusCode, 500);
    assert.deepEqual(result.body, {
        success: false,
        message: "JWT_SECRET is not configured"
    });
    assert.equal(result.nextCalled, false);
});
