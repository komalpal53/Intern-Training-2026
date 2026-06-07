import {
    getTickets,
    findTicketById,
    ticketIdExists,
    createTicket,
    updateTicket,
    deleteTicket,
    searchTickets,
} from './data.js';

let currentEditId = null;
let deleteTicketId = null;

const elements = {
    ticketList: document.getElementById('ticketList'),
    formModal: document.getElementById('formModal'),
    deleteModal: document.getElementById('deleteModal'),
    formTitle: document.getElementById('formTitle'),
    ticketForm: document.getElementById('ticketForm'),
    ticketKey: document.getElementById('ticketKey'),
    subject: document.getElementById('subject'),
    description: document.getElementById('description'),
    status: document.getElementById('status'),
    priority: document.getElementById('priority'),
    assignee: document.getElementById('assignee'),
    searchInput: document.getElementById('searchInput'),
    openCreateButton: document.getElementById('openCreateButton'),
};

function renderTickets(ticketsToRender) {
    elements.ticketList.innerHTML = '';

    if (ticketsToRender.length === 0) {
        elements.ticketList.innerHTML = '<p>No tickets available. Create one to get started!</p>';
        return;
    }

    ticketsToRender.forEach(ticket => {
        const ticketDiv = document.createElement('div');
        ticketDiv.className = 'ticket';
        ticketDiv.innerHTML = `
            <div class="ticket-info">
                <div class="ticket-id">Ticket ${ticket.id}</div>
                <div class="ticket-subject">${ticket.subject}</div>
                <div class="ticket-description">${ticket.description}</div>
                <div class="ticket-meta">Status: ${ticket.status} | Priority: ${ticket.priority}</div>
                <div class="ticket-meta">Assignee: ${ticket.assignee || 'Unassigned'}</div>
            </div>
            <div class="ticket-actions">
                <button class="view-btn" data-action="view" data-id="${ticket.id}">View</button>
                <button class="edit-btn" data-action="edit" data-id="${ticket.id}">Edit</button>
                <button class="delete-btn" data-action="delete" data-id="${ticket.id}">Delete</button>
            </div>
        `;
        elements.ticketList.appendChild(ticketDiv);
    });
}

function displayTickets(query = '') {
    const ticketsToShow = query ? searchTickets(query) : getTickets();
    renderTickets(ticketsToShow);
}

function openCreateForm() {
    currentEditId = null;
    elements.formTitle.textContent = 'Create Ticket';
    elements.ticketForm.reset();
    elements.ticketKey.value = '';
    elements.formModal.style.display = 'block';
}

function openEditForm(id) {
    const ticket = findTicketById(id);
    if (!ticket) return;

    currentEditId = id;
    elements.formTitle.textContent = 'Edit Ticket';
    elements.ticketKey.value = ticket.id;
    elements.subject.value = ticket.subject;
    elements.description.value = ticket.description;
    elements.status.value = ticket.status;
    elements.priority.value = ticket.priority;
    elements.assignee.value = ticket.assignee;
    elements.formModal.style.display = 'block';
}

function closeForm() {
    elements.formModal.style.display = 'none';
}

function saveTicket(event) {
    event.preventDefault();

    const ticketKey = elements.ticketKey.value.trim();
    const subject = elements.subject.value.trim();
    const description = elements.description.value.trim();
    const status = elements.status.value;
    const priority = elements.priority.value;
    const assignee = elements.assignee.value.trim();

    if (!ticketKey || !subject || !description) {
        alert('Please fill in Ticket ID, Subject, and Description.');
        return;
    }

    if (ticketIdExists(ticketKey, currentEditId)) {
        alert('That Ticket ID is already in use. Please choose a different ID.');
        return;
    }

    const ticketData = {
        id: ticketKey,
        subject,
        description,
        status,
        priority,
        assignee,
        createdDate: new Date().toLocaleDateString(),
    };

    if (currentEditId) {
        updateTicket(currentEditId, ticketData);
        currentEditId = ticketKey;
    } else {
        createTicket(ticketData);
    }

    displayTickets(elements.searchInput.value);
    closeForm();
}

function viewTicket(id) {
    const ticket = findTicketById(id);
    if (!ticket) return;

    alert(`ID: ${ticket.id}\nSubject: ${ticket.subject}\nDescription: ${ticket.description}\nStatus: ${ticket.status}\nPriority: ${ticket.priority}\nAssignee: ${ticket.assignee || 'Unassigned'}\nCreated: ${ticket.createdDate}`);
}

function openDeleteConfirm(id) {
    deleteTicketId = id;
    elements.deleteModal.style.display = 'block';
}

function confirmDelete() {
    if (!deleteTicketId) return;
    deleteTicket(deleteTicketId);
    deleteTicketId = null;
    displayTickets(elements.searchInput.value);
    closeDeleteConfirm();
}

function closeDeleteConfirm() {
    elements.deleteModal.style.display = 'none';
}

function handleTicketActions(event) {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    const id = button.dataset.id;

    if (action === 'view') {
        viewTicket(id);
    } else if (action === 'edit') {
        openEditForm(id);
    } else if (action === 'delete') {
        openDeleteConfirm(id);
    }
}

function bindEvents() {
    elements.openCreateButton.addEventListener('click', openCreateForm);
    elements.ticketForm.addEventListener('submit', saveTicket);
    elements.searchInput.addEventListener('input', () => displayTickets(elements.searchInput.value));
    elements.ticketList.addEventListener('click', handleTicketActions);

    document.querySelectorAll('.close').forEach(element => {
        element.addEventListener('click', closeForm);
    });

    document.querySelector('.modal-cancel').addEventListener('click', closeForm);
    document.querySelector('#deleteModal .confirm-delete').addEventListener('click', confirmDelete);
    document.querySelector('#deleteModal .cancel-delete').addEventListener('click', closeDeleteConfirm);

    window.addEventListener('click', event => {
        if (event.target === elements.formModal) closeForm();
        if (event.target === elements.deleteModal) closeDeleteConfirm();
    });
}

function initUi() {
    displayTickets();
    bindEvents();
}

export { initUi };
