import { insertUser } from "./user.repository.js";
import argon2 from 'argon2';
import { RegisterInput } from "./auth.schema.js";

// El servicio trabaja con apis, disco, repositorios, etc.
export async function registerUser(user: RegisterInput) {
    const { email, password } = user;
    // Encriptamos la contraseña antes de guardarla en la base de datos
    const password_hash = await argon2.hash(password,
        {
            type: argon2.argon2id,
            timeCost: 3,
            parallelism: 4
        }
    )
    // Insertamos el usuario en la base de con el email y la contraseña encriptada
    return insertUser(email, password_hash)
}