import { taskModel } from "../models/taskModel.js";
import { taskSchema, updateSchema } from "../validators/taskValidator.js";

export class taskController {
  static async getAll(req, res) {
    const { userID } = req.user;

    try {
      const tasks = await taskModel.getAll(userID);
      if (tasks.length > 0) {
        return res.status(200).send(tasks);
      } else {
        return res.status(404).send("no tasks found");
      }
    } catch (error) {
      console.error(error);
      return res.status(500).send("internal server error");
    }
  }
  static async getByID(req, res) {
    const { id } = req.body;
    const { userID } = req.user;
    if (!id) {
      return res.status(400).send("missing task id");
    }
    try {
      const validation = taskSchema.partial().safeParse({ id: id });
      if (!validation.success) {
        return res
          .status(400)
          .send(validation.error.issues.map((i) => i.message));
      }
      const task = await taskModel.getByID(id, userID);

      if (task) {
        return res.status(200).send(task);
      } else {
        return res.status(404).send("task not found");
      }
    } catch (error) {
      console.error(error);
      return res.status(500).send("internal server error");
    }
  }
  static async createTask(req, res) {
    const { userID } = req.user;
    const { title, description, status } = req.body;
    try {
      const validation = taskSchema.safeParse({
        title: title,
        description: description,
        status: status,
      });
      if (!validation.success) {
        return res
          .status(400)
          .send(validation.error.issues.map((i) => i.message));
      }

      const task = await taskModel.createTask(
        title,
        description,
        userID,
        status,
      );
      return res
        .status(201)
        .send({ message: "task created succesfully", task: task });
    } catch (error) {
      console.error(error);
      return res.status(500).send("internal server error");
    }
  }
  static async updateTask(req, res) {
    const { userID } = req.user;
    const { title, description, status, id } = req.body;
    if (!id) {
      return res.status(400).send("missing task id");
    }
    try {
      const validation = updateSchema.safeParse({
        id: id,
        title: title,
        description: description,
        status: status,
      });
      if (!validation.success) {
        console.log(validation.error);
        return res
          .status(400)
          .send(validation.error.issues.map((i) => i.message));
      }

      const task = await taskModel.getByID(id, userID);

      if (!task) {
        return res.status(404).send("no task to update");
      }
      const updates = { title, description, status };
      for (const [field, value] of Object.entries(updates)) {
        if (value) {
          await taskModel.updateField(id, field, value);
        }
      }
      const newTask = await taskModel.getByID(id, userID);
      return res
        .status(200)
        .send({ message: "task updated succesfully", task: newTask });
    } catch (error) {
      console.error(error);
      return res.status(500).send("internal server error");
    }
  }
  static async deleteTask(req, res) {
    const { userID } = req.user;
    const { id } = req.body;
    if (!id) {
      return res.status(400).send("missing task id");
    }
    try {
      const validation = taskSchema.partial().safeParse({ id: id });
      if (!validation.success) {
        return res
          .status(400)
          .send(validation.error.issues.map((i) => i.message));
      }
      const deleted = await taskModel.deleteTask(id, userID);
      if (!deleted) {
        return res.status(404).send("task not found");
      }
      return res.status(200).send("task deleted succesfully");
    } catch (error) {
      console.error(error);
      return res.status(500).send("internal server error");
    }
  }
}
