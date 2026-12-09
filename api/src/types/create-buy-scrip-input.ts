import { Decimal } from "@prisma/client/runtime/client";

export type createBuyScripInput = {
    name: string, userid: number,
    kitta: number, wacc: number, total: number
}