import mongoose from "mongoose";
interface Auth {
    name: string;
    email: string;
    password?: string;
    number?: number;
    createdAt: Date;
}
declare const authModel: mongoose.Model<Auth, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, Auth, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<Auth & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<Auth, mongoose.Model<Auth, any, any, any, any, any, Auth & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Auth, mongoose.Document<unknown, {}, Auth, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<Auth & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, {
    name?: mongoose.SchemaDefinitionProperty<string, Auth, mongoose.Document<unknown, {}, Auth, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Auth & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    email?: mongoose.SchemaDefinitionProperty<string, Auth, mongoose.Document<unknown, {}, Auth, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Auth & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    password?: mongoose.SchemaDefinitionProperty<string | undefined, Auth, mongoose.Document<unknown, {}, Auth, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Auth & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    number?: mongoose.SchemaDefinitionProperty<number | undefined, Auth, mongoose.Document<unknown, {}, Auth, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Auth & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    createdAt?: mongoose.SchemaDefinitionProperty<Date, Auth, mongoose.Document<unknown, {}, Auth, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Auth & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
}, Auth>, Auth & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export default authModel;
//# sourceMappingURL=auth.model.d.ts.map