import { prisma } from "../../lib/prisma"
import { createUserInput } from "../../types/create-user-input";
export const findUser = async (email: string) => await prisma.user.findUnique({ where: { email: email } });
export const createUser = async (data: createUserInput) => await prisma.user.create({
    data: {
        name: data.name, email: data.email, password: data.hassedPassword,
        photoUrl: data.photoUrl, googleId: data.googleId, role: data.role, phone: data.phone, Boid: data.Boid, MemberSince:
            data.MemberSince, address: data.address
    },
});