import { Request, Response } from "express";
import { verifyToken } from "../lib/jwt";
import { deleteUser } from "../services/delete-user-service";

export const deleteuser = async (req: Request, res: Response) => {
    try {
        const token = req.headers["authorization"]?.split(" ")[1];
        if (token == null) {
            res.status(400).send("require token");
            return;
        }
        const decoded = verifyToken(token);
        const id = Number((decoded as any).id);
        const data = req.body;
        if (!data.suggestion || !data.datetime) {
            res.status(400).send("wrong-body");
            return;
        }
        try {
            await deleteUser(id, data.suggestion, data.datetime);
            res.send("ok");
        } catch (e) {
            console.log(e);
            res.status(404).send("server error");
        }
    } catch (e) {
        res.status(400).send("invalid token");
    }
};
