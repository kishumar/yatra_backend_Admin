

 import Vehicle from "../models/Vehicles.js";

// ✅ Fetch all vehicles belonging to the logged in admin/superadmin
export const getVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(vehicles);
  } catch (error) {
    console.error("Get Vehicles Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// ✅ Add vehicle
export const addVehicle = async (req, res) => {
  try {
    const { number, image, capacity } = req.body;

    if (!number) {
      return res.status(400).json({ message: "Vehicle number is required" });
    }

    const exists = await Vehicle.findOne({ number, createdBy: req.user._id });
    if (exists) {
      return res.status(400).json({ message: "Vehicle already exists" });
    }

    const vehicle = await Vehicle.create({
      number,
      image,   // ✅ save image here
      capacity,
      createdBy: req.user._id,
    });

    res.status(201).json(vehicle);
  } catch (error) {
    console.error("Add Vehicle Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


// ✅ Update vehicle
export const updateVehicle = async (req, res) => {
  try {
    const { id } = req.params;
    const vehicle = await Vehicle.findOne({ _id: id, createdBy: req.user._id });
    if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });

    const { number, image, capacity } = req.body;

    vehicle.number = number || vehicle.number;
    vehicle.image = image || vehicle.image;   // ✅ update image
    vehicle.capacity = capacity || vehicle.capacity;

    await vehicle.save();
    res.json(vehicle);
  } catch (error) {
    console.error("Update Vehicle Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


// ✅ Toggle status
export const toggleVehicleStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const vehicle = await Vehicle.findOne({ _id: id, createdBy: req.user._id });
    if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });

    vehicle.status = vehicle.status === "active" ? "inactive" : "active";
    await vehicle.save();

    res.json({ message: "Status updated", status: vehicle.status });
  } catch (error) {
    console.error("Toggle Status Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// ✅ Delete vehicle
export const deleteVehicle = async (req, res) => {
  try {
    const { id } = req.params;

    const vehicle = await Vehicle.findOne({ _id: id, createdBy: req.user._id });
    if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });

    await vehicle.deleteOne();

    res.json({ message: "Vehicle deleted" });
  } catch (error) {
    console.error("Delete Vehicle Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
