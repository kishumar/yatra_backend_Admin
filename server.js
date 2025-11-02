import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/authRoutes.js";
// import vehicleRoutes from "./routes/vehicleRoutes.js";
import driverRoutes from "./routes/driverRoutes.js";
import vehicleRoutes from "./routes/vehicleRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
 

import connectDB from './config/db.js';
const app = express()


const port = process.env.PORT || 3000;

// hoUKfInmTdKpeJpH


const corsOption = {
  origin: true, // Allows all origins
  credentials: true,
};
app.use(cors(corsOption))

//  Database Connection 
connectDB()

// // // Middleware
app.use(express.json())  

app.use(cookieParser())
// app.use(bodyParser.urlencoded({extended:true}));
 
// / Routes
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);

app.use("/api/drivers", driverRoutes);
 
app.use("/api/vehicles", vehicleRoutes);





 

app.listen(port, ()=>{
    console.log("server is listening for port 5000")
    connectDB();
})
app.get('/',(req, res)=>{
    res.send("Hi i am kishan umar")

})
