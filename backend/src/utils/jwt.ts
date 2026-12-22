import jwt, {type SignOptions, type JwtPayload} from 'jsonwebtoken'; 
import {env} from '../config/env.js'; 

export interface TokenPayLoad {
    sub: string;
    email: string; 
    role: string; 
}

export function signToken(payload: TokenPayLoad): string {
    return jwt.sign(payload, env.jwtSecret, {
        expiresIn: env.jwtExpiresIn as SignOptions['expiresIn'],
    }); 
}


export function verifyToken(token: string): TokenPayLoad & JwtPayload{
    return jwt.verify(token, env.jwtSecret) as TokenPayLoad & JwtPayload; 
}


