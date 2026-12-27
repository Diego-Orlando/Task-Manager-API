import express from "express";
import { authControler } from "../controllers/authController.js";
import { authVerification } from "../middlewares/authVerification.js";
const authRouter = express.Router();
authRouter.post("/", authControler.validateUser);
authRouter.post("/register", authControler.createUser);
authRouter.delete("/", authControler.deleteUser);
authRouter.put("/", authVerification, authControler.updateUser);
export default authRouter;
