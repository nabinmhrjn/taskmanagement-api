import express, { Application } from "express";
import dotenv from "dotenv";
import connectDB from "./config/db";
import taskRoutes from "./routes/taskRoutes";
import { notFound, errorHandler } from "./middleware/errorHandler";

//load environment variables
dotenv.config();

//initialize express app
const app: Application = express();

//middleware
app.use(express.json())
app.use(express.urlencoded({extended: true}));

//connect to database
connectDB();

//Routes
app.use("/api/tasks", taskRoutes);

//error hndler
app.use(notFound);
app.use(errorHandler);

//start server
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})


