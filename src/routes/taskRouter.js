import express from "express";
import { taskController } from "../controllers/taskController.js";

const taskRouter = express.Router();
taskRouter.get("/", taskController.getAll);
taskRouter.get("/:id", taskController.getByID);
taskRouter.post("/", taskController.createTask);
taskRouter.put("/", taskController.updateTask);
taskRouter.delete("/:id", taskController.deleteTask);

export default taskRouter;
