import { Request, Response } from "express";
import { verifyToken } from "../lib/jwt";
import { deleteScrip } from "../services/delete-scrip-service";

export const deletescrip = async (req: Request, res: Response) => {
    try {
        const header = req.headers["authorization"];
        const data = req.body;
        if (header == null) {
            res.status(404).send("require token");
            return;
        }
        if (data.scripName) {
            const token = header.split(" ")[1];
            const decoded = verifyToken(token);
            const id = Number((decoded as any).id);
            await deleteScrip(id, data.scripName);
            res.send("ok");
        } else {
            res.status(400).send("wrong body");
        }
    } catch (e) {
        res.status(400).send("invalid token");
    }
};
