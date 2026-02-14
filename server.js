import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import adminRouter from "./routes/adminRouter.js";



dotenv.config();
connectDB();

const app = express();


app.use(express.json());
app.use(adminRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
        });