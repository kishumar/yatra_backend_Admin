import mongoose from "mongoose";

const driverSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    license: { type: String, required: true, unique: true },
    contact: { type: String, required: true },
    status: { type: String, enum: ["active", "blocked"], default: "active" },
  },
  { timestamps: true }
);

const Driver =  mongoose.model("Driver", driverSchema);
export default Driver






   
 