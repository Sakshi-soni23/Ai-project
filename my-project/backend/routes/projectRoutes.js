import express from "express";
import Project from "../models/Project.js";

const router = express.Router();

// Post new project
router.post("/", async (req, res) => {
    try {
        const project = new Project(req.body);
        await project.save();
        res.status(201).json(project);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
