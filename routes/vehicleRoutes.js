// import express from "express";
// import { getVehicles, addVehicle } from "../controllers/vehicleController.js";
// import { protect } from "../middleware/authMiddleware.js";

// const router = express.Router();

// router.get("/", protect, getVehicles);
// router.post("/", protect, addVehicle);

// export default router;





import express from "express";
import { addVehicle, getVehicles, updateVehicle, toggleVehicleStatus, deleteVehicle } from "../controllers/vehicleController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getVehicles);
router.post("/", protect, addVehicle);
router.put("/:id", protect, updateVehicle);
router.patch("/status/:id", protect, toggleVehicleStatus);
router.delete("/:id", protect, deleteVehicle);

export default router;
