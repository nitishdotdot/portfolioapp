import { Request, Response } from "express";
import { verifyToken } from "../lib/jwt";
import { createFaq, getFaqs } from "../services/faq-service";

export const createfaq = async (req: Request, res: Response) => {
    try {
        const header = req.headers["authorization"];
        if (header == null) {
            res.status(404).send("require token");
            return;
        }
        const token = header.split(" ")[1];
        verifyToken(token);
        const data = req.body;
        if (data.question && data.answer) {
            try {
                const response = await createFaq(data.question, data.answer);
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

export const getfaq = async (req: Request, res: Response) => {
    try {
        const header = req.headers["authorization"];
        if (header == null) {
            res.status(404).send("require token");
            return;
        }
        const token = header.split(" ")[1];
        verifyToken(token);

        try {
            const response = await getFaqs();
            res.send(response);
        } catch (e) {
            console.log(e);
            res.status(404).send("server error");
        }
    } catch (e) {
        res.status(400).send("invalid token");
    }
};
