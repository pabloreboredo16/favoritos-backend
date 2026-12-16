import { Router } from "express";
import { register } from "./auth.controller.js";

// El enrutador solo redirige al controlador correspondiente.
export const authRouter = Router();
authRouter.post("/register", register)  