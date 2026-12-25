
import type { Request, Response } from "express";

import itemsModel from "../models/items.model.js";
import type { AuthRequest } from "../middleware/auth.js";
import uploadImage from "../utility/uploadImage.js";
import userModel from "../models/auth.model.js";


// for location 
function parseCoordinates(
    value: unknown
): { latitude: number; longitude: number } | null {
    let coordinates = value;

    if (typeof coordinates === "string") {
        try {
            coordinates = JSON.parse(coordinates);
        } catch {
            return null;
        }
    }

    if (
        typeof coordinates !== "object" ||
        coordinates === null ||
        Array.isArray(coordinates) ||
        !("latitude" in coordinates) ||
        !("longitude" in coordinates)
    ) {
        return null;
    }

    const { latitude, longitude } = coordinates;

    if (
        typeof latitude !== "number" ||
        !Number.isFinite(latitude) ||
        latitude < -90 ||
        latitude > 90 ||
        typeof longitude !== "number" ||
        !Number.isFinite(longitude) ||
        longitude < -180 ||
        longitude > 180
    ) {
        return null;
    }

    return { latitude, longitude };
}

export const createItems = async (req: AuthRequest, res: Response) => {
    try {

        const {
            name,
            Description,
            category,
            condition,
            price,
            unit,
            paymentOption,
            availability,
            location
        } = req.body;

        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        if (!req.file) {
            return res.status(400).json({
                message: "An item image is required"
            });
        }

        const hasCoordinates =
            req.body.coordinates !== undefined && req.body.coordinates !== "";
        const coordinates = hasCoordinates
            ? parseCoordinates(req.body.coordinates)
            : undefined;

        if (hasCoordinates && !coordinates) {
            return res.status(400).json({
                message: "Pickup coordinates are invalid"
            });
        }

        // Upload image to Cloudinary
        const uploadedImage = await uploadImage(req.file.buffer);

        const newItem = new itemsModel({
            userId,
            name,
            Description,
            category,
            condition,
            price,
            unit,
            paymentOption,
            availability,
            location,
            coordinates,
            image: uploadedImage.secure_url
        });

        await newItem.save();

        return res.status(201).json({
            success: true,
            createdItem: newItem,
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
    try {
        const allItems = await itemsModel.find({});

        return res.status(200).json({
            allItems,
            success: true,
            message: "items find succesfully "
        })

    } catch (error) {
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


const updateItems = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.id;
        const itemsId = req.params.id;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Authentication required"
            });
        }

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

        // Find user
        const user = await userModel.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Find item
        const item = await itemsModel.findById(itemsId);

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Item not found"
            });
        }

        // Check ownership
        if (item.userId.toString() !== userId.toString()) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to update this item"
            });
        }

        // Update image if provided
        if (req.file) {
            const uploadedImage = await uploadImage(req.file.buffer);
            item.image = uploadedImage.secure_url;
        }

        // Update only provided fields
        if (name !== undefined) item.name = name;
        if (Description !== undefined) item.Description = Description;
        if (condition !== undefined) item.condition = condition;
        if (availability !== undefined) item.availability = availability;
        if (location !== undefined) item.location = location;
        if (price !== undefined) item.price = price;
        if (unit !== undefined) item.unit = unit;
        if (paymentOption !== undefined) item.paymentOption = paymentOption;

        // Save updated item
        await item.save();

        return res.status(200).json({
            success: true,
            message: "Item updated successfully",
            item
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


//getting updated Items 



const getUpdatedItems = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Authentication required"
            });
        }

        // Find only updated items belonging to this user
        const items = await itemsModel.find({
            userId,
            $expr: {
                $gt: ["$updatedAt", "$createdAt"] // this is comparing items if items have update any items then it will take that items if not then original updated> created
            }
        });

        if (items.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No updated items found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Updated items found successfully",
            items
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};







export default {
    createItems,
    getItems,
    getItemsByUserId,
    updateItems,
    getUpdatedItems,
};