import { verifyToken } from "../lib/jwt";
import { findFirstBuyScripsHistory } from "../services/trade-history/buy-scrip-history-service";
import { findUser } from "../services/user-service"
import { getLtp } from "../lib/company-name"
import { calculateTotal } from "../utils/calculate-total";

export const user = async (req, res) => {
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
            const response = await findUser(email);
            let holding = 0;

            response?.buyscrips.map(async (i) => {
                const buyscriphistory = await findFirstBuyScripsHistory(Number((decoded as any).id),
                    response!.buyscrips[0].name,);

                const dateDiff = Date.now() - Number(buyscriphistory!.buydatetime);
                holding = Math.floor(dateDiff / (3600000 * 24));
            });
            const response1 = {
                ...response,
                buyscrips: await Promise.all(
                    (response?.buyscrips ?? []).map(async (buyscrip) => {
                        const { ltp, company_name } = await getLtp(buyscrip.name);
                        const total = await calculateTotal(ltp, buyscrip.kitta, true);
                        const companyName = company_name ?? "";
                        const invested = Number(buyscrip.total);
                        const currentProfit = total - Number(buyscrip!.total);
                        return {
                            ...buyscrip,
                            ltp,
                            total,
                            currentProfit,
                            companyName,
                            invested,
                            holding,
                        };
                    })
                ),
            };

            res.send(response1);
        } catch (e) {
            console.log(e);
            res.status(404).send("server error");
        }
    } catch (e) {
        res.status(400).send("invalid token");
    }
};