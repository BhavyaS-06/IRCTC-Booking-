let history = JSON.parse(localStorage.getItem("ticketHistory")) || [];

let output = "";

if(history.length === 0){

    output = "<h2>No Booking History Found</h2>";

}else{

    history.forEach(ticket => {

        output += `

        <div class="ticket">

            <h3>${ticket.pnr}</h3>

            <p><b>Name:</b> ${ticket.name}</p>

            <p><b>Train:</b> ${ticket.train}</p>

            <p><b>From:</b> ${ticket.from}</p>

            <p><b>To:</b> ${ticket.to}</p>

            <p><b>Date:</b> ${ticket.journeyDate}</p>

            <p><b>Fare:</b> ₹${ticket.fare}</p>

        </div>

        `;

    });

}

document.getElementById("history").innerHTML = output;