import { findTradeHistoryInput } from "../../types/find-trade-history-input";
import { prisma } from "../../lib/prisma";
import { createSellScripHistoryInput } from "../../types/create-sell-scrip-history-input";

export const findSellScripsHistory = async (data: findTradeHistoryInput) =>
  await prisma.sellscriphistory.findMany({
    where: data,
  });
export const sellScripHistory = async (userid: number) =>
  await prisma.sellscriphistory.findMany({ where: { userid } });
export const sellScripHistoryCreate = async (
  data: createSellScripHistoryInput,
) =>
  await prisma.sellscriphistory.create({
    data: {
      name: data.name,
      userid: data.userid,
      sellprice: data.sellPrice,
      kitta: data.inputKitta,
      selldatetime: data.sellDatetime,
      wacc: data.wacc,
      total: data.total,
      profit: data.profit,
      profitPercent: data.profitPercent,
      holding: data.holding,
    },
  });
