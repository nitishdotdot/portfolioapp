import { prisma } from "../lib/prisma";

export const createFaq = async (question: string, answer: string) =>
    await prisma.faq.create({ data: { question, answer } });

export const getFaqs = async () => await prisma.faq.findMany({});
