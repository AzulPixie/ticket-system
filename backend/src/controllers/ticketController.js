import mongoose from "mongoose";
import Ticket from "../models/Ticket.js";

export const getTickets = async (req, res) => {
    try {
        const tickets = await Ticket.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            total: tickets.length,
            tickets
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error al obtener los tickets"
        });
    }
};

export const getTicketById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({
            success: false,
            message: "El ID del ticket no es válido"
        });
        }

        const ticket = await Ticket.findById(id);

        if (!ticket) {
        return res.status(404).json({
            success: false,
            message: "Ticket no encontrado"
        });
        }

        return res.status(200).json({
            success: true,
            ticket
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error al obtener el ticket"
        });
    }
};

export const createTicket = async (req, res) => {
    try {
        const {
            title,
            description,
            status,
            priority,
            type,
            responsible
        } = req.body;

        const ticket = await Ticket.create({
            title,
            description,
            status,
            priority,
            type,
            responsible
        });

        return res.status(201).json({
            success: true,
            message: "Ticket creado correctamente",
            ticket
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Error de validación",
                errors: Object.values(error.errors).map(
                (item) => item.message
                )
            });
        }

        return res.status(500).json({
            success: false,
            message: "Error al crear el ticket"
        });
    }
};

export const updateTicket = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "El ID del ticket no es válido"
            });
        }

        const allowedFields = [
            "title",
            "description",
            "status",
            "priority",
            "type",
            "responsible"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const ticket = await Ticket.findByIdAndUpdate( id, updates,
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket no encontrado"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Ticket actualizado correctamente",
            ticket
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Error de validación",
                errors: Object.values(error.errors).map(
                (item) => item.message
                )
            });
        }

        return res.status(500).json({
            success: false,
            message: "Error al actualizar el ticket"
        });
    }
};

export const updateTicketStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "El ID del ticket no es válido"
            });
        }

        if (!["Abierto", "En progreso", "Cerrado"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "El estado proporcionado no es válido"
            });
        }

        const ticket = await Ticket.findByIdAndUpdate(
            id,
            { status },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!ticket) {
        return res.status(404).json({
            success: false,
            message: "Ticket no encontrado"
        });
        }

        return res.status(200).json({
            success: true,
            message: "Estado actualizado correctamente",
            ticket
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error al actualizar el estado"
        });
    }
};

export const deleteTicket = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "El ID del ticket no es válido"
            });
        }

        const ticket = await Ticket.findByIdAndDelete(id);

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket no encontrado"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Ticket eliminado correctamente"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error al eliminar el ticket"
        });
    }
};