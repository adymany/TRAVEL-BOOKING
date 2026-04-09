import { Tour } from "../models/Tour.js";

export async function getAllTours(req, res) {
  try {
    const tours = await Tour.find().sort({ createdAt: -1 });
    res.json(tours);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tours" });
  }
}

export async function getFeaturedTours(req, res) {
  try {
    const tours = await Tour.find({ featured: true }).limit(3);
    res.json(tours);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch featured tours" });
  }
}
