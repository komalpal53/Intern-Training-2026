// Store tickets in localStorage
let tickets = JSON.parse(localStorage.getItem('tickets')) || [];
let currentEditId = null;

// Initialize app
function init() {
    displayTickets();
}

// Display all tickets
function displayTickets() {
    const ticketList = document.getElementById('ticketList');
    ticketList.innerHTML = '';

    if (tickets.length === 0) {
        ticketList.innerHTML = '<p>No tickets available. Create one to get started!</p>';
        return;
    }

    tickets.forEach(ticket => {
        const ticketDiv = document.createElement('div');
        ticketDiv.className = 'ticket';
        ticketDiv.innerHTML = `
            <div class="ticket-info">
                <div class="ticket-id">Ticket ${ticket.id}</div>
                <div class="ticket-subject">${ticket.subject}</div>
                <div>${ticket.description}</div>
                <div class="ticket-status">Status: ${ticket.status} | Priority: ${ticket.priority}</div>
                <div>Assignee: ${ticket.assignee}</div>
            </div>
            <div class="ticket-actions">
                <button class="view-btn" onclick="viewTicket(${JSON.stringify(ticket.id)})">View</button>
                <button class="edit-btn" onclick="openEditForm(${JSON.stringify(ticket.id)})">Edit</button>
                <button class="delete-btn" onclick="openDeleteConfirm(${JSON.stringify(ticket.id)})">Delete</button>
            </div>
        `;
        ticketList.appendChild(ticketDiv);
    });
}

// Open create form
function openCreateForm() {
    currentEditId = null;
    document.getElementById('formTitle').textContent = 'Create Ticket';
    document.getElementById('ticketForm').reset();
    document.getElementById('ticketKey').value = '';
    document.getElementById('formModal').style.display = 'block';
}

// Open edit form
function openEditForm(id) {
    const ticket = tickets.find(t => t.id === id);
    if (ticket) {
        currentEditId = id;
        document.getElementById('formTitle').textContent = 'Edit Ticket';
        document.getElementById('ticketKey').value = ticket.id;
        document.getElementById('subject').value = ticket.subject;
        document.getElementById('description').value = ticket.description;
        document.getElementById('status').value = ticket.status;
        document.getElementById('priority').value = ticket.priority;
        document.getElementById('assignee').value = ticket.assignee;
        document.getElementById('formModal').style.display = 'block';
    }
}

// Close form
function closeForm() {
    document.getElementById('formModal').style.display = 'none';
}

// Save ticket (Create or Update)
document.getElementById('ticketForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const ticketKey = document.getElementById('ticketKey').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const description = document.getElementById('description').value.trim();
    const status = document.getElementById('status').value;
    const priority = document.getElementById('priority').value;
    const assignee = document.getElementById('assignee').value.trim();

    // Validation
    if (!ticketKey || !subject || !description) {
        alert('Please fill in Ticket ID, Subject, and Description.');
        return;
    }

    const duplicate = tickets.find(t => t.id === ticketKey && t.id !== currentEditId);
    if (duplicate) {
        alert('That Ticket ID is already in use. Please choose a different ID.');
        return;
    }

    if (currentEditId) {
        // Update existing ticket
        const ticket = tickets.find(t => t.id === currentEditId);
        if (ticket) {
            ticket.id = ticketKey;
            ticket.subject = subject;
            ticket.description = description;
            ticket.status = status;
            ticket.priority = priority;
            ticket.assignee = assignee;
        }
        currentEditId = ticketKey;
    } else {
        // Create new ticket
        const newTicket = {
            id: ticketKey,
            subject: subject,
            description: description,
            status: status,
            priority: priority,
            assignee: assignee,
            createdDate: new Date().toLocaleDateString()
        };
        tickets.push(newTicket);
    }

    // Save to localStorage
    localStorage.setItem('tickets', JSON.stringify(tickets));
    displayTickets();
    closeForm();
});

// View ticket details
function viewTicket(id) {
    const ticket = tickets.find(t => t.id === id);
    if (ticket) {
        alert(`
ID: ${ticket.id}
Subject: ${ticket.subject}
Description: ${ticket.description}
Status: ${ticket.status}
Priority: ${ticket.priority}
Assignee: ${ticket.assignee}
Created: ${ticket.createdDate}
        `);
    }
}

// Open delete confirmation
let deleteTicketId = null;
function openDeleteConfirm(id) {
    deleteTicketId = id;
    document.getElementById('deleteModal').style.display = 'block';
}

// Confirm delete
function confirmDelete() {
    tickets = tickets.filter(t => t.id !== deleteTicketId);
    localStorage.setItem('tickets', JSON.stringify(tickets));
    displayTickets();
    closeDeleteConfirm();
}

// Close delete confirmation
function closeDeleteConfirm() {
    document.getElementById('deleteModal').style.display = 'none';
}

// Close modals when clicking outside
window.onclick = function(event) {
    const formModal = document.getElementById('formModal');
    const deleteModal = document.getElementById('deleteModal');
    if (event.target === formModal) formModal.style.display = 'none';
    if (event.target === deleteModal) deleteModal.style.display = 'none';
}

// Load tickets when page loads
window.onload = init;