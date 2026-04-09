import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    travellers: { type: Number, required: true, min: 1 },
    tourId: { type: mongoose.Schema.Types.ObjectId, ref: "Tour", required: true },
    travelDate: { type: Date, required: true },
    message: { type: String, trim: true }
  },
  { timestamps: true }
);

export const Booking = mongoose.model("Booking", bookingSchema);
