import { Decimal } from "@prisma/client/runtime/client";

export type createSellScripHistoryInput = {
  name: any;
  userid: number;
  sellPrice: Decimal;
  inputKitta: number;
  sellDatetime: Date;
  wacc: number;
  total: number;
  profit: number;
  profitPercent: number;
  holding: number;
};
