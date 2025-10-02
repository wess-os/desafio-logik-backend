import { prisma } from '../lib/prisma.js';

export const create = async (userData) => {
    return prisma.user.create({
        data: userData,
    });
};

export const findByEmail = async (email) => {
    return prisma.user.findUnique({
        where: { email },
    });
};
