import express from "express";
import { donate, getDonations } from "../controllers/donationController.js";

const router = express.Router();

router.post("/", donate);
router.get("/", getDonations);

export default router;
