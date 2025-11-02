import express from "express";
import {
  addDriver,
  getDrivers,
  toggleDriverStatus,
  updateDriver,
  getDriverById
} from "../controllers/driverController.js";

const router = express.Router();

// Driver routes
router.post("/", addDriver);            
router.get("/", getDrivers);             
router.patch("/:id/status", toggleDriverStatus); 
router.put("/:id", updateDriver);       
router.get("/:id", getDriverById);


export default router;



 