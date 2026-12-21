import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { deleteTicket } from "../services/ticketService";
import { useNotification } from "../context/NotificationContext";
import { useAuth } from "../context/AuthContext";

const TicketTable = ({ tickets, onTicketDeleted }) => {
    const navigate = useNavigate();
    const { showNotification } = useNotification();
    const { user } = useAuth();
    const isAdmin = user?.role === "admin";
    const [ticketToDelete, setTicketToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const handleDelete = (id) => {
        setTicketToDelete(id);
    };

    const confirmDelete = async () => {
        if (!ticketToDelete || deleting) return;

        try {
            setDeleting(true);

            await Promise.all([
                deleteTicket(ticketToDelete),
                new Promise((resolve) => setTimeout(resolve, 600)),
            ]);

            showNotification("Ticket eliminado correctamente.", "success");

            setTicketToDelete(null);
            onTicketDeleted();
        } catch (error) {
            console.error("Error al eliminar el ticket:", error);

            showNotification(
                error.response?.data?.message ||
                    "No se pudo eliminar el ticket.",
                "error"
            );
        } finally {
            setDeleting(false);
        }
    };

    const statusStyles = {
        Abierto: "bg-blue-100 text-blue-700",
        "En progreso": "bg-yellow-100 text-yellow-700",
        Cerrado: "bg-green-100 text-green-700",
    };

    const priorityStyles = {
        Baja: "bg-gray-100 text-gray-700",
        Media: "bg-blue-100 text-blue-700",
        Alta: "bg-orange-100 text-orange-700",
        Crítica: "bg-red-100 text-red-700",
    };

    return (
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            {ticketToDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                onClick={() => {
                    if (!deleting) setTicketToDelete(null);
                }}
                >
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl animate-in fade-in zoom-in-95 duration-200"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <h2 className="text-lg font-bold text-gray-900 text-center">
                            ¿Eliminar ticket?
                        </h2>

                        <p className="mt-2 text-sm text-gray-500 text-center">
                            ¿Estás seguro de que deseas eliminar este ticket? <br></br> Esta acción no se puede deshacer.
                        </p>

                        <div className="mt-6 flex justify-end gap-3">
                            <button
                            type="button"
                            disabled={deleting}
                            onClick={() => setTicketToDelete(null)}
                            className="rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                            >
                                Cancelar
                            </button>

                            <button
                            type="button"
                            onClick={confirmDelete}
                            disabled={deleting}
                            className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {deleting ? "Eliminando..." : "Eliminar"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
            <div className="flex flex-col gap-2 border-b border-gray-200 p-6 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-lg font-bold text-gray-900">
                    Tickets registrados
                </h2>
                <p className="text-sm text-gray-500">
                    Consulta y administra los tickets del sistema.
                </p>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full whitespace-nowrap text-left text-sm">
                    <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                        <tr>
                            <th className="px-5 py-3">Título</th>
                            <th className="px-5 py-3">Tipo</th>
                            <th className="px-5 py-3">Prioridad</th>
                            <th className="px-5 py-3">Estado</th>
                            <th className="px-5 py-3">Responsable</th>
                            <th className="px-5 py-3">Acciones</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {tickets.length > 0 ? (
                            tickets.map((ticket) => (
                                <tr key={ticket._id} className="transition-colors hover:bg-blue-50/40">
                                    <td className="px-5 py-4 font-medium text-gray-800">
                                        {ticket.title}
                                    </td>

                                    <td className="px-5 py-4 text-gray-600">
                                        {ticket.type}
                                    </td>

                                    <td className="px-5 py-4">
                                        <span
                                            className={`rounded-full px-2 py-1 text-xs font-medium ${
                                            priorityStyles[ticket.priority] ||
                                            "bg-gray-100 text-gray-700"
                                            }`}
                                        >
                                            {ticket.priority}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <span
                                            className={`rounded-full px-2 py-1 text-xs font-medium ${
                                            statusStyles[ticket.status] ||
                                            "bg-gray-100 text-gray-700"
                                            }`}
                                        >
                                            {ticket.status}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4 text-gray-600">
                                        {ticket.responsible || "Sin asignar"}
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-2">
                                            <button
                                            onClick={() => navigate(`/tickets/edit/${ticket._id}`)}
                                            className="flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                                            >
                                                <Pencil size={16} />
                                                Editar
                                            </button>

                                            {isAdmin && (
                                                <button onClick={() => handleDelete(ticket._id)}
                                                    className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100"
                                                >
                                                    <Trash2 size={16} />
                                                    Eliminar
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="px-5 py-8 text-center text-gray-500" >
                                    No se encontraron tickets que coincidan con los filtros seleccionados.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TicketTable;