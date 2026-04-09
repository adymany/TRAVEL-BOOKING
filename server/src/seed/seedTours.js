import dotenv from "dotenv";
import mongoose from "mongoose";
import { Tour } from "../models/Tour.js";

dotenv.config();

const tours = [
  {
    title: "Goa Beach Escape",
    destination: "Goa, India",
    duration: "4 Days / 3 Nights",
    price: 14999,
    imageUrl: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1000&q=80",
    description: "Relax on golden beaches, enjoy water sports, and experience Goa nightlife.",
    featured: true
  },
  {
    title: "Himalayan Adventure",
    destination: "Manali, India",
    duration: "6 Days / 5 Nights",
    price: 21999,
    imageUrl: "https://images.unsplash.com/photo-1501556424050-d4816356b73e?auto=format&fit=crop&w=1000&q=80",
    description: "Mountain trekking, river rafting, and scenic valley stays.",
    featured: true
  },
  {
    title: "Royal Rajasthan Tour",
    destination: "Jaipur, Udaipur, Jodhpur",
    duration: "7 Days / 6 Nights",
    price: 27999,
    imageUrl: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1000&q=80",
    description: "Discover forts, palaces, local culture, and desert experiences.",
    featured: false
  },
  {
    title: "Kerala Backwater Retreat",
    destination: "Alleppey, Kerala",
    duration: "5 Days / 4 Nights",
    price: 19999,
    imageUrl: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80",
    description: "Houseboat stay, lush greenery, and peaceful backwater cruises.",
    featured: true
  }
];

async function seedTours() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Tour.deleteMany({});
    await Tour.insertMany(tours);
    console.log("Tours seeded successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
}

seedTours();
