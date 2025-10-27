import express from "express";
import Bid from "../models/Bid.js";
const router = express.Router();

// Place a bid
router.post("/", async (req, res) => {
    try {
        const bid = new Bid(req.body);
        await bid.save();
        res.status(201).json(bid);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get bids for a project
router.get("/:projectId", async (req, res) => {
    try {
        const bids = await Bid.find({ project: req.params.projectId }).populate("freelancer", "name");
        res.json(bids);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
