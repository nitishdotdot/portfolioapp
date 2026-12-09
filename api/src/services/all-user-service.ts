import { prisma } from "../lib/prisma";

export const getAllUsers = async () => await prisma.user.findMany({
    select: {
        name: true,
        email: true,
    },
});
