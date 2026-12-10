
import type { Request, Response } from "express";

import itemsModel from "../models/items.model.js";
import type { AuthRequest } from "../middleware/auth.js";
import uploadImage from "../utility/uploadImage.js";
import userModel from "../models/auth.model.js";
export const createItems = async (req: AuthRequest, res: Response) => {
    try {

        const {
            name,
            Description,
            condition,
            availability,
            location,
            price,
            unit,
            paymentOption
        } = req.body;

        if (!req.user?.id) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        if (!req.file) {
            return res.status(400).json({
                message: "An item image is required"
            });
        }

        const uploadedImage = await uploadImage(req.file.buffer);

        const createItems = new itemsModel({
            name,
            Description,
            condition,
            availability,
            location,
            price,
            unit,
            paymentOption,
            image: uploadedImage.secure_url,
            userId: req.user.id
        });

        await createItems.save();

        return res.status(201).json({
            createdItem: createItems,
            message: "Item added successfully",
        });

    } catch (error) {
        console.error("Failed to create item:", error);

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

const getItemsByUserId = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Authentication required"
            });
        }

        const user = await userModel.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Find all items belonging to this user
        const userItems = await itemsModel.find({ userId });

        return res.status(200).json({
            youItems: userItems,
            success: true,
            message: "Items found successfully"
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Could not find items"
        });
    }
};



//update items 




//delete Items 

const deleteItems = async (req: AuthRequest, res: Response) => {
    try{
    }catch(error){
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Could not delete items"
        });
    }
}








export default {
    createItems,
    getItems,
    getItemsByUserId,
};