import { AppDataSource } from "../config/data-source.js";
import { Tasks } from "../entities/Tasks.js";

const tasksRepo = AppDataSource.getRepository(Tasks);
export class taskModel {
  static async getAll(userID) {
    return await tasksRepo.find({ where: { user: { id: userID } } });
  }
  static async getByID(id, userID) {
    return await tasksRepo
      .createQueryBuilder("task")
      .where("task.id = :id AND task.userId = :userId", {
        id: id,
        userId: userID,
      })
      .getOne();
  }

  static async createTask(title, description, userID, status) {
    var newTask;
    if (!description) {
      description = "";
    }
    if (!status) {
      newTask = await tasksRepo.save({
        title: title,
        description: description,
        user: userID,
        lazyRelations: ["user"],
      });
    } else {
      newTask = await tasksRepo.save({
        title: title,
        description: description,
        status: status,
        user: userID,
        lazyRelations: ["user"],
      });
    }
  }
  static async updateField(id, field, value) {
    await tasksRepo.update({ id: id }, { [field]: value });
  }
  static async deleteTask(id, userID) {
    const result = await tasksRepo
      .createQueryBuilder()
      .delete()
      .from(Tasks)
      .where("id = :id AND userId = :userId", {
        id: id,
        userId: userID,
      })
      .execute();
    if (result.affected === 0) {
      return false;
    }
    return true;
  }
}
