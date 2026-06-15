let tickets = [
    
];

let nextId = 1;

const ticketTable = document.getElementById("ticketTable");
const addBtn = document.getElementById("addBtn");

function displayTickets() {

    ticketTable.innerHTML = "";

    for(let ticket of tickets) {

        ticketTable.innerHTML += `
        <tr>
            <td>${ticket.id}</td>
            <td>${ticket.subject}</td>
            <td>${ticket.status}</td>
            <td>${ticket.priority}</td>
            <td>${ticket.assignee}</td>

            <td>
                <button onclick="viewTicket(${ticket.id})">
                    View
                </button>

                <button onclick="editTicket(${ticket.id})">
                    Edit
                </button>

                <button onclick="deleteTicket(${ticket.id})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    }
}

function addTicket() {

    const subject = document.getElementById("subject").value;
    const status = document.getElementById("status").value;
    const priority = document.getElementById("priority").value;
    const assignee = document.getElementById("assignee").value;

    if(
        subject === "" ||
        status === "" ||
        priority === "" ||
        assignee === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    const newTicket = {
        id: nextId++,
        subject,
        status,
        priority,
        assignee
    };

    tickets.push(newTicket);

    displayTickets();

    document.getElementById("subject").value = "";
    document.getElementById("status").value = "";
    document.getElementById("priority").value = "";
    document.getElementById("assignee").value = "";
}

function viewTicket(id) {

    const ticket = tickets.find(t => t.id === id);

    alert(
        `Ticket ID: ${ticket.id}
Subject: ${ticket.subject}
Status: ${ticket.status}
Priority: ${ticket.priority}
Assignee: ${ticket.assignee}`
    );
}

function editTicket(id) {

    const ticket = tickets.find(t => t.id === id);

    const newSubject = prompt(
        "Enter New Subject",
        ticket.subject
    );

    if(newSubject) {
        ticket.subject = newSubject;
    }

    displayTickets();
}

function deleteTicket(id) {

    tickets = tickets.filter(
        ticket => ticket.id !== id
    );

    displayTickets();
}

addBtn.addEventListener(
    "click",
    addTicket
);

displayTickets();