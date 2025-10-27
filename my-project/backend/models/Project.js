import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    budget: { type: Number, required: true },
    client: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    status: { type: String, default: "Open" }
});

export default mongoose.model("Project", projectSchema);
