import { Decimal } from "@prisma/client/runtime/client";
export type updateBuyscripInput = {
  totalKitta: number;
  wacc?: Decimal;
  grandTotal: Decimal;
};
