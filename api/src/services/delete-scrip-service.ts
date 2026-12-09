import { prisma } from "../lib/prisma";

export const deleteScrip = async (userid: number, name: string) => {
    await prisma.buyscriphistory.deleteMany({ where: { userid, name } });
    await prisma.buyscrip.deleteMany({ where: { userid, name } });
    await prisma.sellscriphistory.deleteMany({ where: { userid, name } });
};
