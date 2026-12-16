import { pool } from '../db/postgres.js'

// El repositorio solamente trabaja con la base de datos.
export async function insertUser(email: string, password_hash: string){
    const query = `
        INSERT INTO users(email, password_hash) 
        VALUES ($1, $2)
        RETURNING id, email
    `
    const result = await pool.query(query, [email, password_hash])
    return result.rows[0] ?? null
}

/*
export async function deleteUser(id: string){
    const query = `
        DELETE FROM users
        WHERE id = $1
        RETURNING id
    `
    const result = await pool.query(query, [id])
    return result.rows[0] ?? null
}
*/