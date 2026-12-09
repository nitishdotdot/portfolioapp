import { prisma } from "../lib/prisma";

export const getAboutApp = async () => await prisma.aboutApp.findUnique({ where: { id: 1 } });
