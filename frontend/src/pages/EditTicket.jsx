import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getTicketById, updateTicket, } from "../services/ticketService";
import { useNotification } from "../context/NotificationContext";

const EditTicket = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { showNotification } = useNotification();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        status: "Abierto",
        priority: "Media",
        type: "Incidencia",
        responsible: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchTicket = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getTicketById(id);
                const ticket = data.ticket || data;

                setFormData({
                    title: ticket.title || "",
                    description: ticket.description || "",
                    status: ticket.status || "Abierto",
                    priority: ticket.priority || "Media",
                    type: ticket.type || "Incidencia",
                    responsible: ticket.responsible || "",
                });
            } catch (err) {
                console.error("Error al obtener el ticket:", err);

                setError(
                    err.response?.data?.message ||
                    "No se pudo cargar la información del ticket."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchTicket();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            await updateTicket(id, formData);
            showNotification("¡Ticket actualizado correctamente!", "success");
            navigate("/dashboard");
        } catch (err) {
            console.error("Error al actualizar el ticket:", err);
            showNotification(
                err.response?.data?.message ||
                    "No se pudo actualizar el ticket.",
                "error"
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <main className="p-6">
                <p className="text-gray-500">Cargando información del ticket...</p>
            </main>
        );
    }

    if (error && !formData.title) {
        return (
            <main className="p-6">
                <p className="text-red-600">{error}</p>
                <button onClick={() => navigate("/dashboard")} className="mt-4 rounded-lg bg-gray-200 px-4 py-2" >
                    Volver al Dashboard
                </button>
            </main>
        );
    }

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                    Editar ticket
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Actualiza la información del ticket seleccionado.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8" >
                <fieldset disabled={saving} className="space-y-6">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Título
                        </label>

                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            maxLength={100}
                            className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Descripción
                        </label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            rows={4}
                            className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Tipo
                            </label>

                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                            >
                                <option value="Incidencia">Incidencia</option>
                                <option value="Solicitud">Solicitud</option>
                                <option value="Mantenimiento">Mantenimiento</option>
                                <option value="Acceso">Acceso</option>
                                <option value="Otro">Otro</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Prioridad
                            </label>

                            <select
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                            >
                                <option value="Baja">Baja</option>
                                <option value="Media">Media</option>
                                <option value="Alta">Alta</option>
                                <option value="Crítica">Crítica</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Estado
                            </label>

                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                            >
                                <option value="Abierto">Abierto</option>
                                <option value="En progreso">En progreso</option>
                                <option value="Cerrado">Cerrado</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Responsable
                            </label>

                            <input
                                type="text"
                                name="responsible"
                                value={formData.responsible}
                                onChange={handleChange}
                                placeholder="Nombre del responsable"
                                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                            {error}
                        </div>
                    )}

                    <div className="flex justify-end gap-3">
                        <button type="button" disabled={saving} onClick={() => navigate("/dashboard")}
                        className="rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-300"
                        >
                            Cancelar
                        </button>

                        <button type="submit" disabled={saving}
                        className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {saving ? "Guardando..." : "Guardar cambios"}
                        </button>
                    </div>
                </fieldset>
            </form>
        </div>
    );
};

export default EditTicket;