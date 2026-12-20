import api from "./api";

export const getTickets = async () => {
    const response = await api.get("/tickets");
    return response.data;
};

export const getTicketById = async (id) => {
    const response = await api.get(`/tickets/${id}`);
    return response.data;
};

export const createTicket = async (ticketData) => {
    const response = await api.post("/tickets", ticketData);
    return response.data;
};

export const updateTicket = async (id, ticketData) => {
    const response = await api.put(`/tickets/${id}`, ticketData);
    return response.data;
};

export const updateTicketStatus = async (id, status) => {
    const response = await api.patch(`/tickets/${id}/status`, { status });
    return response.data;
};

export const deleteTicket = async (id) => {
    const response = await api.delete(`/tickets/${id}`);
    return response.data;
};