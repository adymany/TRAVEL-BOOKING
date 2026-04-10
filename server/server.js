import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

// MongoDB connection
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}

// Tour model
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
const Tour = mongoose.model("Tour", tourSchema);

// Booking model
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
const Booking = mongoose.model("Booking", bookingSchema);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
  })
);
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Travel API is running" });
});

// Tour routes
app.get("/api/tours", async (req, res) => {
  try {
    const tours = await Tour.find().sort({ createdAt: -1 });
    res.json(tours);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tours" });
  }
});

app.get("/api/tours/featured", async (req, res) => {
  try {
    const tours = await Tour.find({ featured: true }).limit(3);
    res.json(tours);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch featured tours" });
  }
});

// Booking routes
app.get("/api/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("tourId", "title destination price")
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
});

app.post("/api/bookings", async (req, res) => {
  try {
    const { fullName, email, phone, travellers, tourId, travelDate, message } = req.body;
    if (!fullName || !email || !phone || !travellers || !tourId || !travelDate) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }
    const selectedTour = await Tour.findById(tourId);
    if (!selectedTour) {
      return res.status(404).json({ message: "Selected tour not found" });
    }
    const booking = await Booking.create({
      fullName,
      email,
      phone,
      travellers,
      tourId,
      travelDate,
      message
    });
    res.status(201).json({ message: "Booking submitted successfully", booking });
  } catch (error) {
    res.status(500).json({ message: "Failed to submit booking" });
  }
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
