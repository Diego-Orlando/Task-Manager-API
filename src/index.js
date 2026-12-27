import express from "express";
import dotenv from "dotenv";
import { AppDataSource } from "./config/data-source.js";
import authRouter from "./routes/authRouter.js";
import taskRouter from "./routes/taskRouter.js";
import process from "node:process";
import cookieParser from "cookie-parser";
import { authVerification } from "./middlewares/authVerification.js";
dotenv.config({ quiet: true });
const app = express();
const port = process.env.PORT;
async function connectDB() {
  try {
    await AppDataSource.initialize(() => {
      console.log("database connected succesfully");
    });
  } catch (error) {
    console.error(error);
  }
}
connectDB();

app.use(cookieParser());
app.use(express.json());
app.use("/auth", authRouter);

app.use("/tasks", authVerification, taskRouter);
app.listen(port, () => {
  console.log(`server running on port http://localhost:${port}`);
});
