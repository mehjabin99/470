import mongoose from "mongoose";

const ideaSchema = new mongoose.Schema(
  {
    title: String,
    description: String
  },
  { timestamps: true }
);

export default mongoose.model("Idea", ideaSchema);
