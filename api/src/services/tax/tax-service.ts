import { prisma } from "../../lib/prisma";
export const findTax = async () => await prisma.tax.findFirst({
    where: { id: 1 },
});