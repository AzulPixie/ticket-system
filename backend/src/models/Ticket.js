import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "El título es obligatorio"],
            trim: true,
            maxlength: [100, "El título no puede superar 100 caracteres"]
        },

        description: {
            type: String,
            required: [true, "La descripción es obligatoria"],
            trim: true
        },

        status: {
            type: String,
            enum: ["Abierto", "En progreso", "Cerrado"],
            default: "Abierto"
        },

        priority: {
            type: String,
            enum: ["Baja", "Media", "Alta", "Crítica"],
            default: "Media"
        },

        type: {
            type: String,
            enum: [
                "Incidencia",
                "Solicitud",
                "Mantenimiento",
                "Acceso",
                "Otro"
            ],
            default: "Otro"
        },

        responsible: {
            type: String,
            trim: true,
            default: ""
        }
    },
    {
            timestamps: true,
            versionKey: false
    }
);

const Ticket = mongoose.model("Ticket", ticketSchema);

export default Ticket;