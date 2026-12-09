import "../lib/dotenv";
import jwt, { decode } from "jsonwebtoken";
export const generateToken = (person) => jwt.sign(person, process.env.JWT_SECRET!);
export const verifyToken = (jwtToken: string) => jwt.verify(jwtToken, process.env.JWT_SECRET!.toString());