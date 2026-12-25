import type { NextFunction, Request, Response } from "express";
export type AuthRequest = Request & {
    user?: {
        id: string;
    };
};
export declare const requireAuth: (req: AuthRequest, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=auth.d.ts.map