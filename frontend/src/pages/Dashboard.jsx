import { Ticket, Clock, CheckCircle, AlertCircle } from "lucide-react";
import useTickets from "../hooks/useTickets";
import TicketTable from "../components/TicketTable";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const { tickets, loading, error, refreshTickets } = useTickets();
    const [statusFilter, setStatusFilter] = useState("Todos");
    const [typeFilter, setTypeFilter] = useState("Todos");
    const filteredTickets = tickets.filter((ticket) => {
        const matchesStatus = statusFilter === "Todos" || ticket.status === statusFilter;
        const matchesType = typeFilter === "Todos" || ticket.type === typeFilter;
        return matchesStatus && matchesType;
    });

    const totalTickets = tickets.length;
    const navigate = useNavigate();
    const openTickets = tickets.filter(
        (ticket) => ticket.status === "Abierto"
    ).length;

    const inProgressTickets = tickets.filter(
        (ticket) => ticket.status === "En progreso"
    ).length;

    const closedTickets = tickets.filter(
        (ticket) => ticket.status === "Cerrado"
    ).length;

    const stats = [
    {
        title: "Total de tickets",
        value: totalTickets,
        icon: Ticket,
    },
    {
        title: "Abiertos",
        value: openTickets,
        icon: AlertCircle,
    },
    {
        title: "En progreso",
        value: inProgressTickets,
        icon: Clock,
    },
    {
        title: "Cerrados",
        value: closedTickets,
        icon: CheckCircle,
    },
    ];

    if (loading && tickets.length === 0) {
        return (
            <div className="p-6">
                <p className="text-gray-500">Cargando tickets...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="m-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
                {error}
            </div>
        );
    }

    return (
        <div  className="space-y-8">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Dashboard
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Resumen general de los tickets registrados.
                    </p>
                </div>

                <button onClick={() => navigate("/tickets/new")} className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700">
                    + Nuevo ticket
                </button>
            </div>
           
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div
                            key={stat.title}
                            className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-500">
                                        {stat.title}
                                    </p>

                                    <p className="mt-3 text-3xl font-bold text-gray-900">
                                        {stat.value}
                                    </p>
                                </div>

                                <div className="rounded-xl bg-blue-50 p-3 text-blue-600 transition-colors group-hover:bg-blue-100">
                                    <Icon size={25} />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="flex flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:flex-row sm:items-end">
                <div className="flex-1">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Filtrar por estado
                    </label>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="w-full rounded-xl border border-gray-300 bg-gray-50 p-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                    >
                        <option value="Todos">Todos los estados</option>
                        <option value="Abierto">Abierto</option>
                        <option value="En progreso">En progreso</option>
                        <option value="Cerrado">Cerrado</option>
                    </select>
                </div>

                <div className="flex-1">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Filtrar por tipo
                    </label>

                    <select
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                        className="w-full rounded-xl border border-gray-300 bg-gray-50 p-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                    >
                        <option value="Todos">Todos los tipos</option>
                        <option value="Incidencia">Incidencia</option>
                        <option value="Solicitud">Solicitud</option>
                        <option value="Mantenimiento">Mantenimiento</option>
                        <option value="Acceso">Acceso</option>
                        <option value="Otro">Otro</option>
                    </select>
                </div>
            </div>
            <TicketTable tickets={filteredTickets} onTicketDeleted={refreshTickets} />
        </div>
    );
};

export default Dashboard;