import { Request, Response } from "express";
import { verifyToken } from "../lib/jwt";
import { getAllUsers } from "../services/all-user-service";

export const alluser = async (req: Request, res: Response) => {
    try {
        const header = req.headers["authorization"];
        if (header == null) {
            res.status(404).send("require token");
            return;
        }
        const token = header.split(" ")[1];
        const decoded = verifyToken(token);
        const role = (decoded as any).role;
        if (role != "admin") {
            res.status(404).send("No Permission");
            return;
        }
        try {
            const response = await getAllUsers();
            res.send(response);
        } catch (e) {
            console.log(e);
            res.status(404).send("server error");
        }
    } catch (e) {
        res.status(400).send("invalid token");
    }
};
