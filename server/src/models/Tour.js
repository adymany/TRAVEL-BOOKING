import mongoose from "mongoose";

const tourSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    destination: { type: String, required: true, trim: true },
    duration: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    imageUrl: { type: String, required: true },
    description: { type: String, required: true },
    featured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const Tour = mongoose.model("Tour", tourSchema);
