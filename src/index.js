import dotenv from "dotenv";
import dns from "dns";
import connectDB from "./db/index.js";
import { app } from "./app.js";

dns.setDefaultResultOrder("ipv4first");
try {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
} catch (e) {
  console.warn("Could not set DNS servers", e);
}

dotenv.config({ 
  path: "./.env"
}); 

connectDB()
.then(() => {
  app.listen(process.env.PORT || 8000, () => {
    console.log(`Server is running on port ${process.env.PORT || 8000}`);
  })
})
.catch((error) => { 
  console.log("MongoDB connection failed:", error);
})














/*

TYPE ONE TO CONNECT TO MONGODB 


import express from "express";
const app = express();

;( async => {
  try {
    await mongoose.connect(`${process.env.MONGO_URI} /${DB_NAME}`,);
    app.on("error", (error) => {
      console.error("Error connecting to MongoDB:", error);
      throw error;
    });
    console.log("Connected to MongoDB");

    app.listen(process.env.PORT, () => {
      console.log(`Server is running on port ${process.env.PORT}`);
    })
    
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    throw error;
  }
})() */