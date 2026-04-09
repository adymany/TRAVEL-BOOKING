import { Booking } from "../models/Booking.js";
import { Tour } from "../models/Tour.js";

export async function createBooking(req, res) {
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
}

export async function getAllBookings(req, res) {
  try {
    const bookings = await Booking.find()
      .populate("tourId", "title destination price")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
}
