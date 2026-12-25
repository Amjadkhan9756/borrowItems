import mongoose, { Schema, Document } from "mongoose";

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

const itemsSchema = new mongoose.Schema<IItems>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    Description: {
      type: String,
      required: true,
    },

    condition: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    unit: {
      type: String,
      required: true,
    },

    paymentOption: {
      type: String,
      required: true,
    },

    availability: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    coordinates: {
      type: new Schema(
        {
          latitude: {
            type: Number,
            required: true,
          },
          longitude: {
            type: Number,
            required: true,
          },
        },
        { _id: false }
      ),
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

const items = mongoose.model<IItems>("items", itemsSchema);

export default items;