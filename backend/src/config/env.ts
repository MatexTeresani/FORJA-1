import 'dotenv/config'; 


function required(name: string): string {
    const value = process.env[name]; 
    if(!value) throw new Error('Missing required environment variable: ' + name);
    return value; 
}

const jwtSecret = required('JWT_SECRET'); 
if(jwtSecret.length < 32) {
    throw new Error('JWT_SECRET must be at least 32 characters long');
}

export const env = {
    nodeEnv: process.env.NODE_ENV ?? 'development', 
    port: Number(process.env.PORT ?? 3000),
    jwtSecret,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '1h',
    supabaseUrl: required('SUPABASE_URL'),
    supabaseSecretKey: required('SUPABASE_SECRET_KEY'),
}; 

