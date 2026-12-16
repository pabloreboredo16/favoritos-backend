import { Request, Response } from "express";
import { registerUser } from "./user.service.js";

// El controlador recibe la peticion, la valida y llama al servicio.
// El controlador jamas trabaja con bd, apis, disco, etc.
export async function register(req: Request, res: Response) {
    const input = req.body;
    // Validacion
    const user = await registerUser(input)
    res.status(201).json(user)
}