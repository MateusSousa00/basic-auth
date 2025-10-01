
import bcrypt from "bcryptjs"
import jwt from 'jsonwebtoken'
import { pool } from "../databases/db";

export class AuthService {
    async generateJwt(name: string, password: string): Promise<string> {
        const hashPassword = await bcrypt.hash(password, 10);
        await pool.query(
            "INSERT INTO users ( name, password) VALUES ($1, $2)",
            [name, hashPassword]
        )
        const token = jwt.sign({user: name}, 'secretKey', { expiresIn: '1h'})
        
        return token

    }

    async protected(token: string): Promise<boolean> {
        const trimmedToken = token.slice(7)
        const decoded = jwt.verify(trimmedToken, 'secretKey')
        if (decoded) {
            return true
        }
        return false
    }
}