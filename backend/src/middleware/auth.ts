import type {NextFunction, Request, Response} from 'express'; 
import jwt from 'jsonwebtoken'; 
import { verifyToken } from '../utils/jwt.js'; 

function extractBearerToken(header: string | undefined): string | null {
    if (!header?.startsWith("Bearer ")) return null; 
    return header.slice('Bearer '.length); 
}

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
    const token = extractBearerToken(req.headers.authorization); 
    if(!token){
        res.status(401).json({error: 'TOKEN REQUERIDO'}); 
        return;
    }
    try {
        req.user = verifyToken(token); 
    }catch(err){
        const message = err instanceof jwt.TokenExpiredError ? 'Token expirado' : 'Token invalido';
        res.status(401).json({error: message}); 
        return; 
    }
    next(); 
}

export function requireRole(...roles: string[]){
    return(req: Request, res: Response, next: NextFunction): void => {
        if (!req.user || !roles.includes(req.user.role)) {
            res.status(403).json({error: "no tenes permisos para esto"}); 
            return;
        }
        next(); 
    }
}
