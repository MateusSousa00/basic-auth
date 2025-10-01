import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";

export class AuthController {
    constructor(
        private readonly authService: AuthService
    ) {}
    async login(req: Request, res: Response): Promise<void> {
        try {
            const { user, password } = req.body;
            if (!user || !password) {
                throw new Error ("Invalid credentials")
            }
            const jwt = await this.authService.generateJwt(user, password);
            res.status(201).json({token: jwt})
        } catch (error) {
            const message = error instanceof Error ? error.message : "Error while generating Jwt";
            res.status(500).json({error: message})
        }
        
    }

    async protected(req: Request, res: Response): Promise<void> {
        try {
            const token = req.headers['authorization'];
            if(!token) {
                throw new Error("Token must be provided")
            }

            const hasAccess = await this.authService.protected(token.toString());
            if (hasAccess){
                res.status(201).json({message: "Valid Token."})
            } else {
                res.status(401).json({message: "Unauthenticated."})
            }
            
        } catch (error) {
            const message = error instanceof Error ? error.message : "Error while trying to access Protected route.";
            res.status(500).json({error: message})
        }
    }
}