import express from "express";
import { getAllTours, getFeaturedTours } from "../controllers/tourController.js";

const router = express.Router();

router.get("/", getAllTours);
router.get("/featured", getFeaturedTours);

export default router;
