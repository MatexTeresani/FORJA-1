import jwt, {type SignOptions, type Algorithm} from 'jsonwebtoken'; 
import {env} from '../config/env.js'; 
const ALGORITHM: Algorithm = 'HS256'; 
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


export function verifyToken(token: string): TokenPayLoad{
    const decoded = jwt.verify(token, env.jwtSecret, {algorithms: [ALGORITHM]}); 
    if (typeof decoded === 'string'){
        throw new jwt.JsonWebTokenError('Payload is a str'); 
    }
    const {sub, email, role} = decoded; 
    if (typeof sub !== 'string' || typeof email !== 'string' || typeof role !== 'string'){
        throw new jwt.JsonWebTokenError('Payload invalido'); 
    }
    return {sub, email, role}; 
}




