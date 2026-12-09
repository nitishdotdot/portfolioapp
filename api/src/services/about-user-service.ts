
import { prisma } from "../lib/prisma";

export const aboutUser = async (email: string) => await prisma.user.findUnique({
    where: { email: email },
    select: {
        name: true,
        email: true,
        phone: true,
        address: true,
        Boid: true,
        MemberSince: true,
        photoUrl: true,
    },
});