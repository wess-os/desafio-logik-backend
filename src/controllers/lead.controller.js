import * as LeadModel from '../models/lead.model.js';
import { Parser } from "json2csv";

export const createLead = async (req, res) => {
    try {
        const newLead = await LeadModel.create(req.body);

        res.status(201).json(newLead);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const getLeads = async (req, res) => {
    try {
        const { page, limit, search } = req.query;

        const result = await LeadModel.findAll({ page, limit, search });

        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const getLeadById = async (req, res) => {
    try {
        const { id } = req.params;

        const lead = await LeadModel.findById(id);

        if (!lead) {
            return res.status(404).json({ message: "Lead não encontrado" });
        }
        res.json(lead);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const updateLead = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedLead = await LeadModel.update(id, req.body);

        if (!updatedLead) {
            return res.status(404).json({ message: "Lead não encontrado para atualizar" });
        }

        res.json(updatedLead);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const deleteLead = async (req, res) => {
    try {
        const { id } = req.params;

        await LeadModel.remove(id);

        res.status(200).json({ message: "Lead deletado" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const exportLeads = async (req, res) => {
    try {
        const allLeads = await LeadModel.findAllForExport();

        if (!allLeads || allLeads.length === 0) {
            return res.status(404).json({ message: "Nenhum lead encontrado para exportar" });
        }

        const fields = [
            'id', 'nome', 'email', 'telefone', 'cargo', 'dataNascimento', 'mensagem',
            'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
            'gclid', 'fbclid', 'createdAt'
        ];
        const parser = new Parser({ fields });
        const csv = parser.parse(allLeads);

        // enviar o arquivo CSV como resposta, forçando o download no navegador
        res.header("Content-Type", "text/csv");
        res.attachment(`leads_export_${new Date().toISOString().split('T')[0]}.csv`);
        res.send(csv);

    } catch (err) {
        console.error("Erro ao exportar leads:", err);
        res.status(500).json({ error: "Ocorreu um erro interno ao gerar o arquivo CSV." });
    }
};