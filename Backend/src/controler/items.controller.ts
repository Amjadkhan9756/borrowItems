import type { Request, Response } from "express";
import jwt from "jsonwebtoken";

import itemsModel from "../models/items.model.js";

const addItems = async (req: Request, res: Response) => {
    try {

        const token = req.headers.authorization?.split(" ")[1];
        const {
            name,
            condition,
            availability,
            location,
            price,
            paymentOption
        } = req.body;

        // const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
        //     id: string;
        //     email: string;
        // };

        return res.status(201).json({
            message: "Item added successfully",
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

export default addItems;