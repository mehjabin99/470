import mongoose from "mongoose";

const donationSchema = new mongoose.Schema(
  {
    donorName: String,
    amount: Number,
    message: String
  },
  { timestamps: true }
);

export default mongoose.model("Donation", donationSchema);
