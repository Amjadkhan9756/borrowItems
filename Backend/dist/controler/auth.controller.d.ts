import type { Request, Response } from 'express';
interface RegisterUserTypes {
    name: string;
    email: string;
    password: string;
    number: string;
}
declare const registerUser: (req: Request<{}, {}, RegisterUserTypes>, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const loginUser: (req: Request<{}, {}, {
    email?: string;
    password?: string;
}>, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const loginWithGoogle: (req: Request<{}, {}, {
    code?: string;
}>, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const signOut: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export default registerUser;
//# sourceMappingURL=auth.controller.d.ts.map