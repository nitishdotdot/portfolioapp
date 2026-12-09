import { verifyToken } from "../../lib/jwt";
import { Request, Response } from "express";
import { findTradeHistoryInput } from "../../types/find-trade-history-input";
import {
  FindBuyScrips,
  updateBuyscrips,
  createBuyscrips,
  deleteManyBuyscrips,
} from "../../services/trade/buy-scrip-service";
import {
  findSellScripsHistory,
  sellScripHistory,
  sellScripHistoryCreate,
} from "../../services/trade-history/sell-scrip-history-service";
import {
  calculateSellTotal,
  calculateTotal,
} from "../../utils/calculate-total";
import { findFirstBuyScripsHistory } from "../../services/trade-history/buy-scrip-history-service";
import { findTax } from "../../services/tax/tax-service";
import { createSellScripHistoryInput } from "../../types/create-sell-scrip-history-input";
import { updateBuyscripInput } from "../../types/update-buy-scrip-input";

export const sellscrip = async (req: Request, res: Response) => {
  try {
    const jwtToken = req.headers["authorization"]?.split(" ")[1];
    if (jwtToken == null) {
      res.status(400).send("require token");
      return;
    }
    const decoded = verifyToken(jwtToken);
    const userid = Number((decoded as any).id);
    const inputKitta = req.body.kitta;
    const sellPrice = req.body.sellprice;
    const sellDatetime = req.body.selldatetime;
    const name = (req.body.name as string).trim().toUpperCase();

    try {
      if (name && sellPrice && inputKitta && sellDatetime) {
        let input: findTradeHistoryInput = { name, userid };
        const buyscrip = await FindBuyScrips(input);
        const sellscriphistory = await findSellScripsHistory(input);
        if (inputKitta > buyscrip!.kitta) {
          res.status(400).send("cannot sell");
          return;
        }
        if (sellscriphistory.length > 0) {
          const buyscrip = await FindBuyScrips(input);
          for (const scrips of sellscriphistory) {
            const date1 = sellDatetime.split("T")[0];
            const date2 = scrips.selldatetime.toISOString().split("T")[0];
            if (date1 == date2) {
              let total = await calculateSellTotal(
                sellPrice,
                inputKitta,
                false,
              );
              let profit = total - Number(buyscrip!.wacc) * inputKitta;
              let day = 0;
              const cgt = await findTax();
              const buyscriphistory = await findFirstBuyScripsHistory(
                userid,
                name,
              );
              const dateDiff =
                new Date(sellDatetime).getTime() -
                Number(buyscriphistory!.buydatetime);
              day = Math.floor(dateDiff / (1000 * 60 * 60 * 24));
              let holding = day;
              if (profit > 0) {
                if (day > 365) {
                  profit = profit - Number(cgt!.longTax.times(profit)) / 100;
                } else {
                  profit = profit - Number(cgt!.shortTax.times(profit)) / 100;
                }
              }
              const profitPercent =
                (profit * 100) / (Number(buyscrip!.wacc) * inputKitta);
              let wacc = total / inputKitta;
              let input: createSellScripHistoryInput = {
                name,
                userid,
                sellPrice,
                inputKitta,
                sellDatetime,
                wacc,
                total,
                profit,
                profitPercent,
                holding,
              };
              await sellScripHistoryCreate(input);
              const leftkitta = Number(buyscrip!.kitta) - inputKitta;

              let totalKitta = leftkitta;
              let grandTotal = buyscrip!.wacc.times(leftkitta);
              let input3: updateBuyscripInput = { totalKitta, grandTotal };
              leftkitta == 0
                ? await deleteManyBuyscrips(input)
                : await updateBuyscrips(input3, buyscrip!.id);
              res.send("ok");
              return;
            }
          }

          let total = await calculateSellTotal(sellPrice, inputKitta, true);
          let profit = total - Number(buyscrip!.wacc) * inputKitta;
          const cgt = await findTax();
          const buyscriphistory = await findFirstBuyScripsHistory(userid, name);
          const dateDiff =
            new Date(sellDatetime).getTime() -
            new Date(buyscriphistory!.buydatetime).getTime();
          const day = Math.floor(dateDiff / (1000 * 60 * 60 * 24));
          let holding = day;
          if (profit > 0) {
            if (day > 365) {
              profit = profit - Number(cgt!.longTax.times(profit)) / 100;
            } else {
              profit = profit - Number(cgt!.shortTax.times(profit)) / 100;
            }
          }
          const profitPercent =
            (profit * 100) / (Number(buyscrip!.wacc) * inputKitta);
          let wacc = total / inputKitta;
          let input1: createSellScripHistoryInput = {
            name,
            userid,
            sellPrice,
            inputKitta,
            sellDatetime,
            wacc,
            total,
            profit,
            profitPercent,
            holding,
          };
          await sellScripHistoryCreate(input1);
          const leftkitta = Number(buyscrip!.kitta) - inputKitta;
          let totalKitta = leftkitta;
          let grandTotal = buyscrip!.wacc.times(leftkitta);
          let input3: updateBuyscripInput = { totalKitta, grandTotal };
          leftkitta == 0
            ? await deleteManyBuyscrips({
                name,
                userid,
              } as findTradeHistoryInput)
            : await updateBuyscrips(input3, buyscrip!.id);
          res.send("ok");
          return;
        }

        let total = await calculateSellTotal(sellPrice, inputKitta, true);
        let wacc = total / inputKitta;
        let profit = total - Number(buyscrip!.wacc) * inputKitta;
        let holding = 0;
        if (profit > 0) {
          const tax = await findTax();
          const buyscriphistory = await findFirstBuyScripsHistory(userid, name);
          const dateDiff =
            new Date(sellDatetime).getTime() -
            Number(buyscriphistory!.buydatetime);
          let day = Math.floor(dateDiff / (1000 * 60 * 60 * 24));
          holding = day;
          if (day > 365) {
            profit = profit - Number(tax?.longTax.times(profit)) / 100;
          } else {
            profit = profit - Number(tax?.shortTax.times(profit)) / 100;
          }
        }

        const profitPercent =
          (profit * 100) / (Number(buyscrip!.wacc) * inputKitta);
        let input1: createSellScripHistoryInput = {
          name,
          userid,
          sellPrice,
          inputKitta,
          sellDatetime,
          wacc,
          total,
          profit,
          profitPercent,
          holding,
        };
        await sellScripHistoryCreate(input1);
        const leftkitta = Number(buyscrip!.kitta) - inputKitta;
        let input2: findTradeHistoryInput = { name, userid };
        let totalKitta = leftkitta;
        let grandTotal = buyscrip!.wacc.times(leftkitta);
        let input3: updateBuyscripInput = { totalKitta, grandTotal };
        leftkitta == 0
          ? await deleteManyBuyscrips(input2)
          : await updateBuyscrips(input3, buyscrip!.id);
        res.send("done");
      } else {
        res.status(400).send("wrong body");
      }
    } catch (e) {
      console.log(e);
      res.status(404).send("server error");
    }
  } catch (e) {
    res.status(400).send("invalid token");
  }
};
