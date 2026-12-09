import { findTradeHistoryInput } from "../../types/find-trade-history-input";
import { updateBuyscripInput } from "../../types/update-buy-scrip-input";
import { createBuyScripInput } from "../../types/create-buy-scrip-input";
import { prisma } from "../../lib/prisma";
export const FindBuyScrips = async (data: findTradeHistoryInput) =>
  await prisma.buyscrip.findFirst({
    where: data,
  });
export const updateBuyscrips = async (data: updateBuyscripInput, id: number) =>
  await prisma.buyscrip.update({
    where: { id: id },
    data: { kitta: data.totalKitta, wacc: data.wacc, total: data.grandTotal },
  });
export const createBuyscrips = async (data: createBuyScripInput) =>
  await prisma.buyscrip.create({
    data: {
      name: data.name,
      kitta: data.kitta,
      userid: data.userid,
      total: data.total,
      wacc: data.wacc,
    },
  });
export const deleteManyBuyscrips = async (data: findTradeHistoryInput) =>
  await prisma.buyscrip.deleteMany({ where: data });
