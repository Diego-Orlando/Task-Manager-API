import { userSchema, updateSchema } from "../validators/authValidator.js";
import { authModel } from "../models/authModel.js";
import jwt from "jsonwebtoken";

export class authControler {
  static async validateUser(req, res) {
    const { password, username, email } = req.body;
    try {
      const validation = userSchema.safeParse({
        name: username,
        password: password,
        email: email,
      });
      if (!validation.success) {
        return res
          .status(400)
          .send(validation.error.issues.map((i) => i.message));
      }

      const user = await authModel.FindUser(username, email, password);

      const token = jwt.sign({ userID: user.id }, process.env.JWT_SECRET, {
        expiresIn: "5h",
      });
      res.cookie("authToken", token, {
        httpOnly: true,
        sameSite: "strict",
        maxAge: 5 * 60 * 60 * 1000,
      });
      return res.status(200).send({ message: "login succesfull", user: user });
    } catch (error) {
      if (
        error.message == "user does not exist" ||
        error.message == "password does not match"
      ) {
        return res.status(400).send(error.message);
      } else {
        console.error(error);
        return res.status(500).send("internal server error");
      }
    }
  }
  static async createUser(req, res) {
    const { password, username, email } = req.body;
    try {
      const validation = userSchema.safeParse({
        name: username,
        password: password,
        email: email,
      });
      if (!validation.success) {
        return res
          .status(400)
          .send(validation.error.issues.map((i) => i.message));
      }

      const user = await authModel.createUser(username, email, password);
      const token = jwt.sign({ userID: user.id }, process.env.JWT_SECRET, {
        expiresIn: "5h",
      });
      res.cookie("authToken", token, {
        httpOnly: true,
        sameSite: "strict",
        maxAge: 5 * 60 * 60 * 1000,
      });
      return res
        .status(201)
        .send({ message: "user created succesfully", user: user });
    } catch (error) {
      if (error.message == "email already exists") {
        return res.status(409).send(error.message);
      } else {
        console.error(error);
        return res.status(500).send("internal server error");
      }
    }
  }
  static async deleteUser(req, res) {
    const { password, username, email } = req.body;
    try {
      const validation = userSchema.safeParse({
        name: username,
        password: password,
        email: email,
      });
      if (!validation.success) {
        return res
          .status(400)
          .send(validation.error.issues.map((i) => i.message));
      }

      await authModel.FindUser(username, email, password);
      await authModel.deleteUser(username, email);
      res.clearCookie("authToken");
      return res.status(200).send("user deleted succesfully");
    } catch (error) {
      if (
        error.message == "user does not exist" ||
        error.message == "password does not match"
      ) {
        return res.status(400).send(error.message);
      } else {
        console.error(error);
        return res.status(500).send("internal server error");
      }
    }
  }
  static async updateUser(req, res) {
    const { password, newUsername, newPassword, newEmail } = req.body;
    const { userID } = req.user;
    try {
      const validation = updateSchema.safeParse({
        password: password,
        name: newUsername,
        newPassword: newPassword,
        email: newEmail,
      });
      if (!validation.success) {
        return res
          .status(400)
          .send(validation.error.issues.map((i) => i.message));
      }
      await authModel.findUserByID(userID, password);

      if (newEmail) {
        const emailIsUnique = await authModel.findUserByEmail(newEmail);
        if (emailIsUnique !== null) {
          return res.status(400).send("new email adress alredy exists");
        }
      }

      const updates = {
        name: newUsername,
        password: newPassword,
        email: newEmail,
      };
      for (const [field, value] of Object.entries(updates)) {
        if (value) {
          await authModel.updateField(field, value, userID);
        }
      }
      var newUser;
      if (newPassword) {
        newUser = await authModel.findUserByID(userID, newPassword);
      } else {
        newUser = await authModel.findUserByID(userID, password);
      }

      return res
        .status(200)
        .send({ message: "user updated succesfully", user: newUser });
    } catch (error) {
      if (
        error.message == "user does not exist" ||
        error.message == "password is incorrect"
      ) {
        return res.status(400).send(error.message);
      } else {
        console.error(error);
        return res.status(500).send("internal server error");
      }
    }
  }
}
