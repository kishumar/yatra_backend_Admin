import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema({
  number: { type: String, required: true },

  image: { type: String },
  capacity: { type: String },
  status: { type: String, default: "active" },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Admin",
    required: true,
  },
}, { timestamps: true });

export default mongoose.model("Vehicle", vehicleSchema);
