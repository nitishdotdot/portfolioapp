import {
  createBuyScripHistory,
  findBuyScripsHistory,
} from "../../services/trade-history/buy-scrip-history-service";
import { verifyToken } from "../../lib/jwt";
import { Decimal } from "@prisma/client/runtime/client";
import { findTradeHistoryInput } from "../../types/find-trade-history-input";
import {
  createBuyscrips,
  FindBuyScrips,
  updateBuyscrips,
} from "../../services/trade/buy-scrip-service";
import "../../utils/calculate-total";
import { calculateTotal } from "../../utils/calculate-total";
import { createBuyScripHistoryInput } from "../../types/create-buy-scrip-history-input";
import { updateBuyscripInput } from "../../types/update-buy-scrip-input";
import { createBuyScripInput } from "../../types/create-buy-scrip-input";
import { Request, Response } from "express";
export const buyScrip = async (req: Request, res: Response) => {
  try {
    const jwtToken = req.headers["authorization"]?.split(" ")[1];
    if (jwtToken == null) {
      res.status(400).send("require token");
      return;
    }
    const decoded = verifyToken(jwtToken);
    const userid = Number((decoded as any).id);
    const inputKitta = req.body.kitta;
    const inputBuyprice = req.body.buyprice;
    const buydatetime = req.body.buydatetime;
    const name = (req.body.name as string).trim().toUpperCase();
    let wacc;
    try {
      if (name && inputBuyprice && inputKitta && buydatetime) {
        let input1: findTradeHistoryInput = { name, userid };
        const buyscripshistory = await findBuyScripsHistory(input1);
        if (buyscripshistory != null) {
          if (buyscripshistory.length > 0) {
            const buyscrip = await FindBuyScrips(input1);
            let total0 = buyscrip!.total;
            let kitta0 = buyscrip!.kitta;
            for (const scrips of buyscripshistory) {
              const date1 = buydatetime.split("T")[0];
              const date2 = scrips.buydatetime.toISOString().split("T")[0];
              if (date1 == date2) {
                let inputTotal = await calculateTotal(
                  inputBuyprice,
                  inputKitta,
                  false,
                );
                let grandTotal = total0.plus(inputTotal);
                let totalKitta = kitta0 + inputKitta;
                let wacc = (grandTotal as Decimal).times(1 / totalKitta);
                let inputWacc = inputTotal / inputKitta;
                await updateBuyscrips(
                  { totalKitta, wacc, grandTotal },
                  buyscrip!.id,
                );
                await createBuyScripHistory({
                  name,
                  userid,
                  inputBuyprice,
                  inputKitta,
                  buydatetime,
                  inputWacc,
                  inputTotal,
                });
                res.send("ok");
                return;
              }
            }
            let inputTotal = await calculateTotal(
              inputBuyprice,
              inputKitta,
              true,
            );
            let grandTotal = total0.plus(inputTotal);
            let totalKitta = kitta0 + inputKitta;
            let wacc = (grandTotal as Decimal).times(1 / totalKitta);
            await updateBuyscrips(
              { totalKitta, wacc, grandTotal },
              buyscrip!.id,
            );
            let inputWacc = inputTotal / inputKitta;
            await createBuyScripHistory({
              name,
              userid,
              inputBuyprice,
              inputKitta,
              buydatetime,
              inputWacc,
              inputTotal,
            });
            res.send("ok");
            return;
          }
        }
        let inputTotal = await calculateTotal(inputBuyprice, inputKitta, true);
        let total = inputTotal;
        let kitta = inputKitta;
        let inputWacc = inputTotal / inputKitta;
        let wacc = inputWacc;
        await createBuyScripHistory({
          name,
          userid,
          inputBuyprice,
          inputKitta,
          buydatetime,
          inputWacc,
          inputTotal,
        });
        await createBuyscrips({ name, userid, kitta, wacc, total });
        res.send("done");
      } else {
        res.send("wrong body");
      }
    } catch (e) {
      console.log(e);
      res.status(404).send("server error");
    }
  } catch (e) {
    res.status(400).send("invalid token");
  }
};
