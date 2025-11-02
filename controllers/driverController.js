import Driver from "../models/Driver.js";

//  Add new driver
export const addDriver = async (req, res) => {
  try {
    const driver = new Driver(req.body);
    await driver.save();
    res.status(201).json({ success: true, message: "Driver added", driver });
  } catch (err) {
    console.error("Error adding driver:", err);
    res.status(500).json({ success: false, message: "Error adding driver" });
  }
};

//  Get all drivers
// Get all drivers or recent ones
export const getDrivers = async (req, res) => {
  try {
    let filter = {};

    // If ?recent=true => show last 24 hours
    if (req.query.recent === "true") {
      const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
      filter.createdAt = { $gte: oneDayAgo };
    }

    const drivers = await Driver.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, drivers });
  } catch (err) {
    console.error("Error fetching drivers:", err);
    res.status(500).json({ success: false, message: "Error fetching drivers" });
  }
};


//  Update driver status (active/blocked)
export const toggleDriverStatus = async (req, res) => {
  try {
    const driver = await Driver.findById(req.params.id);
    if (!driver) return res.status(404).json({ message: "Driver not found" });

    driver.status = driver.status === "active" ? "blocked" : "active";
    await driver.save();

    res.json({ success: true, driver });
  } catch (err) {
    console.error("Error updating status:", err);
    res.status(500).json({ success: false, message: "Error updating status" });
  }
};

// Edit driver details
export const updateDriver = async (req, res) => {
  try {
    const updated = await Driver.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Driver not found" });

    res.json({ success: true, driver: updated });
  } catch (err) {
    console.error("Error updating driver:", err);
    res.status(500).json({ success: false, message: "Error updating driver" });
  }
};




export const getDriverById = async (req, res) => {
  try {
    const driver = await Driver.findById(req.params.id);
    if (!driver) return res.status(404).json({ message: "Driver not found" });
    res.status(200).json(driver);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};







 