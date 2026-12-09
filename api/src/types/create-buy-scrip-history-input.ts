import { Decimal } from "@prisma/client/runtime/client";

export type createBuyScripHistoryInput = {
    name: string,
    userid: number,
    inputBuyprice: Decimal,
    inputKitta: number,
    buydatetime: Date,
    inputWacc: number,
    inputTotal: number,
}