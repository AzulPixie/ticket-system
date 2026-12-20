import { useState, useEffect } from "react";
import { getTickets } from "../services/ticketService";

const useTickets = () => {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchTickets = async () => {
        try {
            setLoading(true);
            setError(null);

            const data = await getTickets();

            setTickets(data.tickets || []);
        } catch (err) {
            console.error("Error al obtener los tickets:", err);
            setError(
                err.response?.data?.message ||
                "No se pudieron cargar los tickets."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTickets();
    }, []);

    return { tickets, loading, error, refreshTickets: fetchTickets, };
};

export default useTickets;