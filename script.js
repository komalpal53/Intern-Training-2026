const ticketTableBody = document.getElementById('ticketTableBody');
const ticketModalBackdrop = document.getElementById('ticketModalBackdrop');
const ticketForm = document.getElementById('ticketForm');
const modalTitle = document.getElementById('modalTitle');
const submitTicketButton = document.getElementById('submitTicketButton');
const createTicketButton = document.getElementById('createTicketButton');
const cancelButton = document.getElementById('cancelButton');
const closeModalButton = document.getElementById('closeModalButton');
const emptyState = document.getElementById('emptyState');
const summaryCard = document.getElementById('summaryCard');
const filterButtons = document.querySelectorAll('.filter-button');

const subjectInput = document.getElementById('subjectInput');
const descriptionInput = document.getElementById('descriptionInput');
const statusInput = document.getElementById('statusInput');
const priorityInput = document.getElementById('priorityInput');
const assigneeInput = document.getElementById('assigneeInput');
const dueDateInput = document.getElementById('dueDateInput');
const subjectError = document.getElementById('subjectError');
const assigneeError = document.getElementById('assigneeError');

const STORAGE_KEY = 'ticket_management_tickets';

const defaultTickets = [
  {
    id: 'TCKT-1001',
    subject: 'Login page error',
    description: 'Users cannot sign in when using Google auth.',
    status: 'in process',
    priority: 'high',
    assignee: 'Priya Sharma',
    dueDate: '2026-06-12',
  },
  {
    id: 'TCKT-1002',
    subject: 'Mobile layout issue',
    description: 'Sidebar overlaps content on narrow screens.',
    status: 'not started',
    priority: 'medium',
    assignee: 'Akash Verma',
    dueDate: '2026-06-18',
  },
  {
    id: 'TCKT-1003',
    subject: 'Email notification failing',
    description: 'Ticket notifications are not being sent for updates.',
    status: 'complete',
    priority: 'low',
    assignee: 'Sneha Patel',
    dueDate: '2026-06-05',
  },
];

function loadTickets() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return [...defaultTickets];
    }
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [...defaultTickets];
  } catch (error) {
    console.warn('Failed to load tickets from localStorage:', error);
    return [...defaultTickets];
  }
}

function saveTickets() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
  } catch (error) {
    console.warn('Failed to save tickets to localStorage:', error);
  }
}

let tickets = loadTickets();

let activeFilter = 'all';
let editingTicketId = null;
let currentModalMode = 'create';

function formatStatus(status) {
  const label = document.createElement('span');
  label.className = `status-pill status-${status.replace(/ /g, '\\ ')}`;
  label.textContent = status.replace(/\b\w/g, (char) => char.toUpperCase());
  return label;
}

function renderSummary() {
  const total = tickets.length;
  const notStarted = tickets.filter((ticket) => ticket.status === 'not started').length;
  const inProcess = tickets.filter((ticket) => ticket.status === 'in process').length;
  const complete = tickets.filter((ticket) => ticket.status === 'complete').length;

  summaryCard.innerHTML = `
    <strong>${total} tickets</strong> • ${notStarted} not started • ${inProcess} in process • ${complete} complete
  `;
}

function renderTicketTable() {
  ticketTableBody.innerHTML = '';
  const filteredTickets = tickets.filter((ticket) => activeFilter === 'all' || ticket.status === activeFilter);

  if (filteredTickets.length === 0) {
    emptyState.style.display = 'block';
    renderSummary();
    return;
  }

  emptyState.style.display = 'none';

  filteredTickets.forEach((ticket) => {
    const row = document.createElement('tr');
    const statusCell = document.createElement('td');
    const idCell = document.createElement('td');
    const subjectCell = document.createElement('td');
    const priorityCell = document.createElement('td');
    const assigneeCell = document.createElement('td');
    const actionsCell = document.createElement('td');

    idCell.textContent = ticket.id;
    subjectCell.textContent = ticket.subject;
    priorityCell.textContent = ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1);
    assigneeCell.textContent = ticket.assignee;
    statusCell.appendChild(formatStatus(ticket.status));

    const viewButton = document.createElement('button');
    viewButton.className = 'secondary-button';
    viewButton.textContent = 'View';
    viewButton.onclick = () => openViewTicket(ticket.id);

    const editButton = document.createElement('button');
    editButton.className = 'secondary-button';
    editButton.textContent = 'Edit';
    editButton.onclick = () => openEditTicket(ticket.id);

    const deleteButton = document.createElement('button');
    deleteButton.className = 'secondary-button';
    deleteButton.style.color = 'var(--danger)';
    deleteButton.textContent = 'Delete';
    deleteButton.onclick = () => deleteTicket(ticket.id);

    actionsCell.className = 'ticket-actions';
    actionsCell.append(viewButton, editButton, deleteButton);

    row.append(idCell, subjectCell, statusCell, priorityCell, assigneeCell, actionsCell);
    ticketTableBody.appendChild(row);
  });

  renderSummary();
}

function openModal(mode) {
  currentModalMode = mode;
  ticketModalBackdrop.classList.remove('hidden');

  if (mode === 'create') {
    modalTitle.textContent = 'New Ticket';
    submitTicketButton.textContent = 'Create Ticket';
    ticketForm.querySelectorAll('input, textarea, select').forEach((control) => {
      control.disabled = false;
    });
    submitTicketButton.type = 'submit';
  } else if (mode === 'edit') {
    modalTitle.textContent = 'Edit Ticket';
    submitTicketButton.textContent = 'Update Ticket';
    ticketForm.querySelectorAll('input, textarea, select').forEach((control) => {
      control.disabled = false;
    });
    submitTicketButton.type = 'submit';
  } else if (mode === 'view') {
    modalTitle.textContent = 'View Ticket';
    submitTicketButton.textContent = 'Close';
    ticketForm.querySelectorAll('input, textarea, select').forEach((control) => {
      control.disabled = true;
    });
    submitTicketButton.type = 'button';
  }
}

function closeModal() {
  ticketModalBackdrop.classList.add('hidden');
  ticketForm.reset();
  editingTicketId = null;
  currentModalMode = 'create';
  subjectError.textContent = '';
  assigneeError.textContent = '';
}

function validateForm() {
  let valid = true;
  subjectError.textContent = '';
  assigneeError.textContent = '';

  if (subjectInput.value.trim().length < 5) {
    subjectError.textContent = 'Subject must be at least 5 characters.';
    valid = false;
  }

  if (assigneeInput.value.trim().length < 2) {
    assigneeError.textContent = 'Assignee name is required.';
    valid = false;
  }

  return valid;
}

function generateTicketId() {
  const highestNumber = tickets.reduce((max, ticket) => {
    const match = ticket.id.match(/TCKT-(\d+)/);
    const number = match ? Number(match[1]) : 1000;
    return Math.max(max, number);
  }, 1000);
  return `TCKT-${highestNumber + 1}`;
}

function openCreateTicket() {
  editingTicketId = null;
  openModal('create');
}

function openViewTicket(id) {
  const ticket = tickets.find((item) => item.id === id);
  if (!ticket) return;
  editingTicketId = null;
  subjectInput.value = ticket.subject;
  descriptionInput.value = ticket.description;
  statusInput.value = ticket.status;
  priorityInput.value = ticket.priority;
  assigneeInput.value = ticket.assignee;
  dueDateInput.value = ticket.dueDate || '';
  openModal('view');
}

function openEditTicket(id) {
  const ticket = tickets.find((item) => item.id === id);
  if (!ticket) return;
  editingTicketId = id;
  subjectInput.value = ticket.subject;
  descriptionInput.value = ticket.description;
  statusInput.value = ticket.status;
  priorityInput.value = ticket.priority;
  assigneeInput.value = ticket.assignee;
  dueDateInput.value = ticket.dueDate || '';
  openModal('edit');
}

function deleteTicket(id) {
  if (!confirm('Delete this ticket? This action cannot be undone.')) {
    return;
  }
  tickets = tickets.filter((ticket) => ticket.id !== id);
  saveTickets();
  renderTicketTable();
}

ticketForm.addEventListener('submit', (event) => {
  if (currentModalMode === 'view') {
    closeModal();
    return;
  }

  event.preventDefault();
  if (!validateForm()) return;

  const ticketData = {
    subject: subjectInput.value.trim(),
    description: descriptionInput.value.trim(),
    status: statusInput.value,
    priority: priorityInput.value,
    assignee: assigneeInput.value.trim(),
    dueDate: dueDateInput.value,
  };

  if (editingTicketId) {
    tickets = tickets.map((ticket) => {
      if (ticket.id === editingTicketId) {
        return { ...ticket, ...ticketData };
      }
      return ticket;
    });
  } else {
    tickets.push({
      id: generateTicketId(),
      ...ticketData,
    });
  }

  saveTickets();
  renderTicketTable();
  closeModal();
});

createTicketButton.addEventListener('click', openCreateTicket);
cancelButton.addEventListener('click', closeModal);
closeModalButton.addEventListener('click', closeModal);

ticketModalBackdrop.addEventListener('click', (event) => {
  if (event.target === ticketModalBackdrop) {
    closeModal();
  }
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    activeFilter = button.dataset.status;
    renderTicketTable();
  });
});

renderTicketTable();
