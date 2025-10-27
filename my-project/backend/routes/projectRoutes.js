import express from "express";
import Project from "../models/Project.js";

const router = express.Router();

// POST new project
router.post("/", async (req, res) => {
    try {
        const project = new Project(req.body);
        await project.save();
        res.status(201).json(project);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET all projects with client name
router.get("/", async (req, res) => {
    try {
        const projects = await Project.find().populate("client", "name");
        res.status(200).json(projects);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
