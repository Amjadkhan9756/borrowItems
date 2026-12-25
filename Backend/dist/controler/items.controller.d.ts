import type { Request, Response } from "express";
import type { AuthRequest } from "../middleware/auth.js";
export declare const createItems: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getItems: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const getItemsByUserId: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const updateItems: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const getUpdatedItems: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const _default: {
    createItems: typeof createItems;
    getItems: typeof getItems;
    getItemsByUserId: typeof getItemsByUserId;
    updateItems: typeof updateItems;
    getUpdatedItems: typeof getUpdatedItems;
};
export default _default;
//# sourceMappingURL=items.controller.d.ts.map