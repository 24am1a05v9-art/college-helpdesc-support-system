document.getElementById("helpdeskForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const ticket = {
        name: document.getElementById("name").value,
        roll: document.getElementById("roll").value,
        department: document.getElementById("department").value,
        issue: document.getElementById("issue").value,
        description: document.getElementById("description").value
    };

    let tickets = JSON.parse(localStorage.getItem("tickets")) || [];
    tickets.push(ticket);
    localStorage.setItem("tickets", JSON.stringify(tickets));

    displayTickets();
    this.reset();
});

function displayTickets() {
    const ticketList = document.getElementById("ticketList");
    ticketList.innerHTML = "";

    let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

    tickets.forEach(ticket => {
        let row = `<tr>
            <td>${ticket.name}</td>
            <td>${ticket.roll}</td>
            <td>${ticket.department}</td>
            <td>${ticket.issue}</td>
            <td>${ticket.description}</td>
        </tr>`;
        ticketList.innerHTML += row;
    });
}

displayTickets();
document.getElementById("helpdeskForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const ticket = {
        ticketId: "SVR" + Math.floor(Math.random() * 10000),
        name: document.getElementById("name").value,
        roll: document.getElementById("roll").value,
        department: document.getElementById("department").value,
        issue: document.getElementById("issue").value,
        description: document.getElementById("description").value,
        status: "Open"
    };

    let tickets = JSON.parse(localStorage.getItem("tickets")) || [];
    tickets.push(ticket);
    localStorage.setItem("tickets", JSON.stringify(tickets));

    alert("Your Ticket ID is: " + ticket.ticketId);
    displayTickets();
    this.reset();
});
