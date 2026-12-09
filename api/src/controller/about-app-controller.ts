import { Request, Response } from "express";
import { verifyToken } from "../lib/jwt";
import { getAboutApp } from "../services/about-app-service";

export const aboutapp = async (req: Request, res: Response) => {
    try {
        const header = req.headers["authorization"];
        if (header == null) {
            res.status(404).send("require token");
            return;
        }
        const token = header.split(" ")[1];
        verifyToken(token);

        try {
            const response = await getAboutApp();
            res.send(response);
        } catch (e) {
            console.log(e);
            res.status(404).send("server error");
        }
    } catch (e) {
        res.status(400).send("invalid token");
    }
};
