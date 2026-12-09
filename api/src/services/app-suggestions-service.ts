import { prisma } from "../lib/prisma";

export const createSuggestion = async (suggestion: string, datetime: string) =>
    await prisma.appSuggestions.create({ data: { suggestion, datetime } });
