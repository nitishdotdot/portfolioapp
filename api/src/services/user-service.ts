import { prisma } from "../lib/prisma";

export const findUser = async (email: string) => await prisma.user.findUnique({
    where: { email: email },
    select: {
        name: true,
        email: true,
        buyscrips: {
            select: {
                name: true,
                kitta: true,
                wacc: true,
                total: true,
            },
        },
    },
})