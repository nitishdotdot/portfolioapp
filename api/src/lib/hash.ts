import bcrypt from "bcrypt";
export async function comparePassword(password: string, hassedPassword: string) { return await bcrypt.compare(password, hassedPassword); }
export async function hassThisPassword(password: string) { return await bcrypt.hash(password, 10); }
