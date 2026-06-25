import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import cors from 'cors';

import authRoutes from "./routes/authRoutes.js";
import noteRoutes from "./routes/noteRoutes.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

app.get("/", (res,req)=> {
  res.send("Secure Notes api");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=> {
  console.log(`Server running on ${PORT}`);
});