import jwt from "jsonwebtoken";
import dotenv from "dotenv"

dotenv.config();

const generateToken = (payload: string | object, expiry: string | number = "1h") => {
    return jwt.sign(payload, process.env.JWT_SECRET as string, {
        expiresIn: expiry as any,
    });
};

const verfiyToken = (token: string): jwt.JwtPayload | string => {
    return jwt.verify(token, process.env.JWT_SECRET as string);
};

export{
    generateToken,verfiyToken
};