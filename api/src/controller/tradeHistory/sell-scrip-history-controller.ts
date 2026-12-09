import { Request, Response } from "express";
import { verifyToken } from "../../lib/jwt";
import { sellScripHistory } from "../../services/trade-history/sell-scrip-history-service";

export const sellscriphistory = async (req: Request, res: Response) => {
    try {
        const header = req.headers["authorization"];
        if (header == null) {
            res.status(404).send("require token");
            return;
        }
        const token = header.split(" ")[1];
        const decoded = verifyToken(token);
        try {
            const response = await sellScripHistory(Number((decoded as any).id));
            res.send(response);                        // no helper: holding is already saved
        } catch (e) {
            console.log(e);
            res.status(404).send("server error");
        }
    } catch (e) {
        res.status(400).send("invalid token");
    }
};