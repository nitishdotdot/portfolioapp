import { prisma } from "../lib/prisma";

export const updateUserData = async (id: number, data: any, imageUrl: string) => await prisma.user.update({
    where: { id },
    data: {
        phone: data.phone,
        address: data.address,
        MemberSince: data.memberSince,
        Boid: data.boid,
        ...(imageUrl == "" ? {} : { photoUrl: imageUrl }),
    },
});
