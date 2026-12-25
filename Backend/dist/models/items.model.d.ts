import mongoose, { Document } from "mongoose";
export interface IItems extends Document {
    userId: mongoose.Types.ObjectId;
    category: string;
    name: string;
    Description: string;
    condition: string;
    price: number;
    unit: string;
    paymentOption: string;
    availability: string;
    image: string;
    location: string;
    coordinates?: {
        latitude: number;
        longitude: number;
    };
    createdAt: Date;
    updatedAt: Date;
}
declare const items: mongoose.Model<IItems, {}, {}, {}, Document<unknown, {}, IItems, {}, mongoose.DefaultSchemaOptions> & IItems & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IItems & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}>;
export default items;
//# sourceMappingURL=items.model.d.ts.map