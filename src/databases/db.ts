import { Pool } from "pg";

export const pool = new Pool({
    connectionString: 'postgresql://postgres:psswd@localhost:5432/testdb'
})

pool.on('connect', () => {
    console.log("Database connected")
})

pool.on('error', (error) => {
    console.error("error while running database", error)
    process.exit(-1)
})

export async function initializeDatabase() {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                password VARCHAR NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `)
        console.log("Database initialized")
    } catch (error) {
        console.error("Error while generating tables:", error);
        throw error;
    }
    
}