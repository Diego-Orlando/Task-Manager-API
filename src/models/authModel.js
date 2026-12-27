import { AppDataSource } from "../config/data-source.js";
import argon2 from "argon2";
import { Users } from "../entities/Users.js";

const userRepo = AppDataSource.getRepository(Users);
export class authModel {
  static async FindUser(Username, Email, Password) {
    const exists = await userRepo.findOne({
      where: { name: Username, email: Email },
    });
    if (exists === null) {
      throw new Error("user does not exist");
    } else {
      const matches = await argon2.verify(exists.password, Password);
      if (matches !== true) {
        throw new Error("password does not match");
      }
      const { password, ...userWithoutPassword } = exists;
      return userWithoutPassword;
    }
  }
  static async createUser(Username, Email, Password) {
    const exists = await userRepo.findOne({
      where: { email: Email },
    });
    if (exists !== null) {
      throw new Error("email already exists");
    } else {
      const hash = await argon2.hash(Password);
      const user = await userRepo.save({
        name: Username,
        email: Email,
        password: hash,
      });
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    }
  }
  static async deleteUser(Username, Email) {
    await userRepo.delete({
      name: Username,
      email: Email,
    });
  }
  static async updateField(field, value, id) {
    if (field == "password") {
      const hash = await argon2.hash(value);
      await userRepo.update({ id: id }, { [field]: hash });
    } else {
      await userRepo.update({ id: id }, { [field]: value });
    }
  }
  static async findUserByEmail(Email) {
    const exists = await userRepo.findOne({ where: { email: Email } });
    if (!exists) {
      return null;
    }
    const { password, ...user } = exists;
    return user;
  }
  static async findUserByID(id, Password) {
    const exists = await userRepo.findOne({ where: { id: id } });
    if (!exists) {
      throw new Error("user does not exist");
    }
    const matches = await argon2.verify(exists.password, Password);
    if (!matches) {
      throw new Error("password is incorrect");
    }
    const { password, ...user } = exists;
    return user;
  }
}
