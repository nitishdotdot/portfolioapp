import { prisma } from "../lib/prisma";

export const deleteUser = async (id: number, suggestion: string, datetime: string) => {
    await prisma.appSuggestions.create({ data: { suggestion, datetime } });
    await prisma.buyscrip.deleteMany({ where: { userid: id } });
    await prisma.buyscriphistory.deleteMany({ where: { userid: id } });
    await prisma.sellscriphistory.deleteMany({ where: { userid: id } });
    await prisma.user.delete({ where: { id } });
};
