
import type { Request, Response } from "express";
import jwt from "jsonwebtoken";

import itemsModel from "../models/items.model.js";

export const createItems = async (req: Request, res: Response) => {
    try {

        const {
            name,
            condition,
            availability,
            location,
            price,
            paymentOption
        } = req.body;

        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                message: "Unauthorized: Token not provided"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
            id: string;
            email: string;
        };

        const userId = decoded.id;

        const createItems = new itemsModel({
            name,
            condition,
            availability,
            location,
            price,
            paymentOption,
            image: req.file?.path,
            createdBy: userId
        });

        await createItems.save();

        return res.status(201).json({
            createdItem: createItems,
            message: "Item added successfully",
        });

    } catch (error) {
        console.log(error);

        if (error instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({
                message: "Invalid or expired token"
            });
        }

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};



export const getItems = async (req: Request, res: Response) => {
    try{
        const allItems = await itemsModel.find({});
        
        return res.status(200).json({
            allItems,
            success:true,
            message:"items find succesfully "
        })

    }catch(error){
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Could not find items"
        });
    }
}

export default {
    createItems,
    getItems,
};