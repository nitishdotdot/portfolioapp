import { Request, Response } from "express";           // types for req and res
import { verifyToken } from "../../lib/jwt";              // checks the token
import { buyScripHistory } from "../../services/trade-history/buy-scrip-history-service";

// helper: days from the buy date until today
const getHoldingDays = (buydatetime: Date) =>
    Math.floor((Date.now() - Number(buydatetime)) / (1000 * 60 * 60 * 24));

export const buyscriphistory = async (req: Request, res: Response) => {
    try {
        const header = req.headers["authorization"];   // "Bearer <token>"
        if (header == null) {                          // no token sent
            res.status(404).send("require token");
            return;
        }
        const token = header.split(" ")[1];            // take the token part
        const decoded = verifyToken(token);            // throws if invalid
        try {
            const history = await buyScripHistory(Number((decoded as any).id)); // fetch rows
            const response = history.map((i) => ({     // go through each row
                ...i,                                  // keep its fields
                holding: getHoldingDays(i.buydatetime), // add holding days
            }));
            res.send(response);                        // send the result
        } catch (e) {                                  // database error
            console.log(e);
            res.status(404).send("server error");
        }
    } catch (e) {                                      // token error
        res.status(400).send("invalid token");
    }
};