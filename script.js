const ticketForm = document.getElementById("ticketForm");
const ticketTableBody = document.getElementById("ticketTableBody");

let tickets = [];

ticketForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const ticketId = document.getElementById("ticketId").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const status = document.getElementById("status").value;
    const priority = document.getElementById("priority").value;
    const assignee = document.getElementById("assignee").value.trim();

    const editIndex = document.getElementById("editIndex").value;

    // Validation
    if (
        ticketId === "" ||
        subject === "" ||
        status === "" ||
        priority === "" ||
        assignee === ""
    ) {
        alert("All fields are required!");
        return;
    }

    const ticket = {
        ticketId,
        subject,
        status,
        priority,
        assignee
    };

    if (editIndex === "") {
        tickets.push(ticket);
    } else {
        tickets[editIndex] = ticket;
        document.getElementById("formTitle").innerText =
            "Create Ticket";
    }

    ticketForm.reset();
    document.getElementById("editIndex").value = "";

    renderTickets();
});

function renderTickets() {

    ticketTableBody.innerHTML = "";

    tickets.forEach((ticket, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${ticket.ticketId}</td>
            <td>${ticket.subject}</td>
            <td>${ticket.status}</td>
            <td>${ticket.priority}</td>
            <td>${ticket.assignee}</td>
            <td>
                <button class="edit-btn"
                    onclick="editTicket(${index})">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteTicket(${index})">
                    Delete
                </button>
            </td>
        `;

        ticketTableBody.appendChild(row);
    });
}

function editTicket(index) {

    const ticket = tickets[index];

    document.getElementById("ticketId").value =
        ticket.ticketId;

    document.getElementById("subject").value =
        ticket.subject;

    document.getElementById("status").value =
        ticket.status;

    document.getElementById("priority").value =
        ticket.priority;

    document.getElementById("assignee").value =
        ticket.assignee;

    document.getElementById("editIndex").value =
        index;

    document.getElementById("formTitle").innerText =
        "Update Ticket";
}

function deleteTicket(index) {

    const confirmDelete =
        confirm("Are you sure you want to delete this ticket?");

    if (confirmDelete) {

        tickets.splice(index, 1);

        renderTickets();
    }
}