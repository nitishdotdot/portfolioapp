import { Decimal } from "@prisma/client/runtime/client";
import { findTax } from "../services/tax/tax-service";
export async function calculateTotal(buyprice: number, inputKitta: number, dp: boolean) {
    const tax = await findTax();
    const sebComm = tax?.sebComm as Decimal;
    const brComm = tax?.brComm as Decimal;
    const dpCharge = tax?.dpCharge as number;
    const total =
        buyprice *
        inputKitta *
        Number(brComm?.plus(sebComm).times(1 / 100)) +
        (dp ? dpCharge : 0) +
        buyprice * inputKitta;
    return total;
}
export async function calculateSellTotal(sellPrice: number, inputKitta: number, dp: boolean) {
    const tax = await findTax();
    const sebComm = tax?.sebComm as Decimal;
    const brComm = tax?.brComm as Decimal;
    const dpCharge = tax?.dpCharge as number;
    const total =
        sellPrice * inputKitta -
        sellPrice *
        inputKitta *
        Number(brComm?.plus(sebComm).times(1 / 100)) - (dp ? dpCharge : 0);
    return total;
}