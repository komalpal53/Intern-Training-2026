const STORAGE_KEY = 'tickets';
let tickets = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function persistTickets() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
}

function getTickets() {
    return [...tickets];
}

function findTicketById(id) {
    return tickets.find(ticket => ticket.id === id) || null;
}

function ticketIdExists(id, excludeId = null) {
    return tickets.some(ticket => ticket.id === id && ticket.id !== excludeId);
}

function createTicket(ticket) {
    tickets.push(ticket);
    persistTickets();
    return ticket;
}

function updateTicket(id, updates) {
    const ticket = findTicketById(id);
    if (!ticket) return null;
    Object.assign(ticket, updates);
    persistTickets();
    return ticket;
}

function deleteTicket(id) {
    tickets = tickets.filter(ticket => ticket.id !== id);
    persistTickets();
}

function searchTickets(query) {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return getTickets();

    return tickets.filter(ticket => {
        return (
            ticket.id.toLowerCase().includes(normalized) ||
            ticket.subject.toLowerCase().includes(normalized) ||
            ticket.description.toLowerCase().includes(normalized) ||
            ticket.status.toLowerCase().includes(normalized) ||
            ticket.priority.toLowerCase().includes(normalized) ||
            ticket.assignee.toLowerCase().includes(normalized) ||
            ticket.createdDate?.toLowerCase().includes(normalized) ||
            ticket.dueDate?.toLowerCase().includes(normalized)
        );
    });
}

export {
    getTickets,
    findTicketById,
    ticketIdExists,
    createTicket,
    updateTicket,
    deleteTicket,
    searchTickets,
};
