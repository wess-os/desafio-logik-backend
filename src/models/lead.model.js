import { prisma } from '../lib/prisma.js';

export const findAll = async ({ page = 1, limit = 10, search = '' }) => {
    const pageNumber = parseInt(page, 10);
    const pageSize = parseInt(limit, 10);
    const skip = (pageNumber - 1) * pageSize;

    const whereClause = search ? {
        OR: [
            { nome: { contains: search, mode: 'insensitive' } },
            { email: { contains: search, mode: 'insensitive' } },
        ],
    } : {};

    const [leads, totalLeads] = await prisma.$transaction([
        prisma.lead.findMany({
            where: whereClause,
            skip: skip,
            take: pageSize,
            orderBy: {
                createdAt: 'desc',
            },
        }),
        prisma.lead.count({ where: whereClause }),
    ]);

    const totalPages = Math.ceil(totalLeads / pageSize);

    return {
        leads,
        totalPages,
        currentPage: pageNumber,
        totalLeads,
    };
};

export const findAllForExport = async () => {
    return prisma.lead.findMany({
        orderBy: {
            createdAt: 'desc',
        },
    });
};

export const findById = async (id) => {
    return prisma.lead.findUnique({
        where: { id: parseInt(id, 10) },
    });
};

export const create = async (leadData) => {
    const {
        nome, email, telefone, cargo, dataNascimento, mensagem,
        utm_source, utm_medium, utm_campaign, utm_term, utm_content, gclid, fbclid
    } = leadData;

    return prisma.lead.create({
        data: {
            nome, email, telefone, cargo,
            dataNascimento: new Date(dataNascimento),
            mensagem, utm_source, utm_medium, utm_campaign, utm_term, utm_content, gclid, fbclid,
        },
    });
};

export const update = async (id, leadData) => {
    const { nome, email, telefone, cargo, dataNascimento, mensagem } = leadData;

    const updateData = {
        ...(nome && { nome }),
        ...(email && { email }),
        ...(telefone && { telefone }),
        ...(cargo && { cargo }),
        ...(mensagem && { mensagem }),
        ...(dataNascimento && { dataNascimento: new Date(dataNascimento) })
    };

    return prisma.lead.update({
        where: { id: parseInt(id, 10) },
        data: updateData
    });
};

export const remove = async (id) => {
    return prisma.lead.delete({
        where: { id: parseInt(id, 10) },
    });
};