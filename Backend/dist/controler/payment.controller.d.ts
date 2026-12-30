import type { Response } from "express";
import type { AuthRequest } from "../middleware/auth.js";
export declare const uploadQr: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const _default: {
    uploadQr: typeof uploadQr;
};
export default _default;
//# sourceMappingURL=payment.controller.d.ts.map