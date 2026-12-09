import { verifyToken } from "../lib/jwt";
import { aboutUser } from "../services/about-user-service";

export const aboutuser = async (req, res) => {
    try {
        const header = req.headers["authorization"];
        if (header == null) {
            res.status(404).send("require token");
            return;
        }
        const token = header.split(" ")[1];
        const decoded = verifyToken(token);
        const email = (decoded as any).email;
        try {
            const response = await aboutUser(email); res.send(response);
        } catch (e) {
            console.log(e);
            res.status(404).send("server error");
        }
    } catch (e) {
        res.status(400).send("invalid token");
    }
};