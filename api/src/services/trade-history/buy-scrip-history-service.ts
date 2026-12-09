import { findTradeHistoryInput } from "../../types/find-trade-history-input";
import { prisma } from "../../lib/prisma";
import { createBuyScripHistoryInput } from "../../types/create-buy-scrip-history-input";
export const findBuyScripsHistory = async (data: findTradeHistoryInput) =>
  await prisma.buyscriphistory.findMany({
    where: data,
  });
export const createBuyScripHistory = async (data: createBuyScripHistoryInput) =>
  await prisma.buyscriphistory.create({
    data: {
      name: data.name,
      userid: data.userid,
      buyprice: data.inputBuyprice,
      kitta: data.inputKitta,
      buydatetime: data.buydatetime,
      wacc: data.inputWacc,
      total: data.inputTotal,
    },
  });
export const findFirstBuyScripsHistory = async (userId: number, name: string) =>
  await prisma.buyscriphistory.findFirst({
    where: { userid: userId, name: name },
  });
export const buyScripHistory = async (userid: number) =>
  await prisma.buyscriphistory.findMany({
    // get many rows
    where: { userid }, // only this user's
    select: {
      // only these columns
      name: true,
      kitta: true,
      buydatetime: true,
      buyprice: true,
      total: true,
    },
  });
