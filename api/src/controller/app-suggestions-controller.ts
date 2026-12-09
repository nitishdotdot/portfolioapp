import { Request, Response } from "express";
import { verifyToken } from "../lib/jwt";
import { createSuggestion } from "../services/app-suggestions-service";

export const appsuggestions = async (req: Request, res: Response) => {
    try {
        const header = req.headers["authorization"];
        if (header == null) {
            res.status(404).send("require token");
            return;
        }
        const token = header.split(" ")[1];
        verifyToken(token);
        const data = req.body;
        if (data.suggestion && data.datetime) {
            try {
                const response = await createSuggestion(data.suggestion, data.datetime);
                res.send(response);
            } catch (e) {
                console.log(e);
                res.status(404).send("server error");
            }
        } else {
            res.status(400).send("wrong body");
        }
    } catch (e) {
        res.status(400).send("invalid token");
    }
};
