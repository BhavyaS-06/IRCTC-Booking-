/* ==========================================
            IRCTC BOOKING SYSTEM
            PART - 1
========================================== */

function bookTicket() {

    console.clear();
    console.log("Booking Started...");

    // ==========================
    // GET FORM VALUES
    // ==========================

    const name = document.getElementById("name").value.trim();
    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;
    const mobile = document.getElementById("mobile").value.trim();
    const aadhaar = document.getElementById("aadhaar").value.trim();
    const date = document.getElementById("date").value;
    const tickets = parseInt(document.getElementById("tickets").value);
    const train = document.getElementById("train").value;
    const time = document.getElementById("time").value;
    const seat = document.getElementById("seat").value;

    const payment = document.querySelector(
        'input[name="payment"]:checked'
    );

    // ==========================
    // VALIDATION
    // ==========================

    if (
        name === "" ||
        from === "" ||
        to === "" ||
        mobile === "" ||
        aadhaar === "" ||
        date === "" ||
        isNaN(tickets) ||
        train === "" ||
        time === "" ||
        seat === "" ||
        payment === null
    ) {

        alert("Please fill all the details.");

        return;

    }

    if (from === to) {

        alert("Source and Destination cannot be same.");

        return;

    }

    if (!/^[0-9]{10}$/.test(mobile)) {

        alert("Enter valid Mobile Number.");

        return;

    }

    if (!/^[0-9]{12}$/.test(aadhaar)) {

        alert("Enter valid Aadhaar Number.");

        return;

    }

    const today = new Date().toISOString().split("T")[0];

    if (date < today) {

        alert("Journey date cannot be in the past.");

        return;

    }

    // ==========================
    // CALCULATIONS
    // ==========================

    const amount = tickets * 500;

    const pnr =
        "PNR" +
        Math.floor(100000 + Math.random() * 900000);

    const bookingId =
        "IRCTC" +
        Math.floor(1000000 + Math.random() * 9000000);

    const passengerId =
        "PSG" +
        Math.floor(1000 + Math.random() * 9000);

    const bookingTime =
        new Date().toLocaleString();

    // ==========================
    // RANDOM COACH
    // ==========================

    const coachList = [

        "S1",
        "S2",
        "S3",
        "B1",
        "B2",
        "A1",
        "A2"

    ];

    const coach =
        coachList[
            Math.floor(
                Math.random() * coachList.length
            )
        ];

    // ==========================
    // RANDOM SEAT
    // ==========================

    const seatNumber =
        Math.floor(Math.random() * 72) + 1;

    // ==========================
    // RANDOM PLATFORM
    // ==========================

    const platform =
        Math.floor(Math.random() * 10) + 1;

    // ==========================
    // ARRIVAL TIME
    // ==========================

    const arrivalTimes = [

        "09:30 AM",
        "12:45 PM",
        "04:20 PM",
        "08:10 PM",
        "11:30 PM"

    ];

    const arrival =
        arrivalTimes[
            Math.floor(
                Math.random() *
                arrivalTimes.length
            )
        ];

    // ==========================
    // JOURNEY DURATION
    // ==========================

    const durations = [

        "2 hrs 30 mins",
        "4 hrs",
        "5 hrs 45 mins",
        "7 hrs",
        "9 hrs 15 mins"

    ];

    const duration =
        durations[
            Math.floor(
                Math.random() *
                durations.length
            )
        ];

    // ==========================
    // QR IMAGE
    // ==========================

    const qr = "image/qr.png";

    // ==========================
    // STATION CODES
    // ==========================

    const stationCode = {

        "Chennai Central (MAS)": "MAS",
        "Chennai Egmore (MS)": "MS",
        "Tambaram (TBM)": "TBM",
        "Katpadi Junction (KPD)": "KPD",
        "Villupuram Junction (VM)": "VM",
        "Salem Junction (SA)": "SA",
        "Erode Junction (ED)": "ED",
        "Coimbatore Junction (CBE)": "CBE",
        "Tiruchirappalli Junction (TPJ)": "TPJ",
        "Madurai Junction (MDU)": "MDU",
        "Tirunelveli Junction (TEN)": "TEN",
        "Bengaluru City (SBC)": "SBC",
        "Mumbai CSMT": "CSMT"

    };

    const fromCode =
        stationCode[from] || "";

    const toCode =
        stationCode[to] || "";

    // ==========================
    // PROCESSING SCREEN
    // ==========================

    document.getElementById("result").innerHTML = `

    <div class="processing-card">

        <div class="loader"></div>

        <h2>⏳ Processing Payment...</h2>

        <p>Please wait while we confirm your booking.</p>

    </div>

    `;

    // ===== PART 2 CONTINUES HERE =====

    setTimeout(function () {
        // ==========================
        // SAVE BOOKING HISTORY
        // ==========================

        const ticketData = {

            pnr: pnr,
            bookingId: bookingId,
            passengerId: passengerId,

            name: name,
            mobile: mobile,
            aadhaar: aadhaar,

            from: from,
            fromCode: fromCode,

            to: to,
            toCode: toCode,

            train: train,

            journeyDate: date,

            departure: time,

            arrival: arrival,

            duration: duration,

            coach: coach,

            seatClass: seat,

            seatNumber: seatNumber,

            platform: platform,

            tickets: tickets,

            payment: payment.value,

            fare: amount,

            bookingTime: bookingTime

        };

        let history =
            JSON.parse(
                localStorage.getItem("ticketHistory")
            ) || [];

        history.push(ticketData);

        localStorage.setItem(
            "ticketHistory",
            JSON.stringify(history)
        );

        // ==========================
        // SUCCESS CARD
        // ==========================

        document.getElementById("result").innerHTML = `

<div class="success-card">

<div class="success-icon">

✔

</div>

<h2>

Booking Successful

</h2>

<p>

Your payment has been completed successfully.

</p>

<h3>

${pnr}

</h3>

</div>

<div class="ticket">

<div class="ticket-header">

<div>

<h2>

🚆 IRCTC E-Ticket

</h2>

<p>

Indian Railway Catering & Tourism Corporation

</p>

</div>

<div>

<img src="${qr}" class="qr-code">

</div>

</div>

<hr>

<div class="ticket-grid">

<div>

<h4>PNR Number</h4>

<p>${pnr}</p>

</div>

<div>

<h4>Booking ID</h4>

<p>${bookingId}</p>

</div>

<div>

<h4>Passenger ID</h4>

<p>${passengerId}</p>

</div>

<div>

<h4>Booking Time</h4>

<p>${bookingTime}</p>

</div>

</div>

<hr>

<div class="ticket-details">
<p><b>👤 Passenger Name</b> : ${name}</p>

<p><b>📱 Mobile Number</b> : ${mobile}</p>

<p><b>🪪 Aadhaar Number</b> : ${aadhaar}</p>

<hr>

<p><b>🚉 From Station</b> : ${from} (${fromCode})</p>

<p><b>🏁 Destination</b> : ${to} (${toCode})</p>

<p><b>🚆 Train Name</b> : ${train}</p>

<p><b>📅 Journey Date</b> : ${date}</p>

<p><b>🕒 Departure Time</b> : ${time}</p>

<p><b>⏰ Arrival Time</b> : ${arrival}</p>

<p><b>⌛ Journey Duration</b> : ${duration}</p>

<hr>

<p><b>💺 Seat Class</b> : ${seat}</p>

<p><b>🚃 Coach</b> : ${coach}</p>

<p><b>🪑 Seat Number</b> : ${seatNumber}</p>

<p><b>🚉 Platform</b> : ${platform}</p>

<p><b>🎫 Number of Tickets</b> : ${tickets}</p>

<hr>

<p><b>💳 Payment Method</b> : ${payment.value}</p>

<p><b>💰 Total Fare</b> : ₹${amount}</p>

<p>

<b>📌 Booking Status</b> :

<span class="confirmed">

✅ Confirmed

</span>

</p>

</div>

<hr>

<div class="journey-message">

<h2>

🎉 Happy Journey, ${name}!

</h2>

<p>

Thank you for choosing IRCTC.

We wish you a safe and pleasant journey.

</p</div>

</div>

`;

        // ==========================
        // SHOW BUTTONS
        // ==========================

        const ticketButtons =
            document.getElementById("ticketButtons");

        if (ticketButtons) {

            ticketButtons.style.display = "flex";

        }

        // ==========================
        // AUTO SCROLL
        // ==========================

        document
            .getElementById("result")
            .scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        // ==========================
        // RESET FORM
        // ==========================

        const bookingForm =
            document.getElementById("bookingForm");

        if (bookingForm) {

            bookingForm.reset();

        }

    }, 2000);

}

/* ==========================================
            PRINT TICKET
========================================== */

function printTicket() {

    window.print();

}

/* ==========================================
          DOWNLOAD PDF
========================================== */

function downloadTicket() {

    const ticket =
        document.querySelector(".ticket");

    if (!ticket) {

        alert("No ticket found.");

        return;

    }

    const options = {

        margin: 0.5,

        filename: "IRCTC_E_Ticket.pdf",

        image: {

            type: "jpeg",

            quality: 1

        },

        html2canvas: {

            scale: 2

        },

        jsPDF: {

            unit: "in",

            format: "a4",

            orientation: "portrait"

        }

    };

    html2pdf()

        .set(options)

        .from(ticket)

        .save();

}

/* ==========================================
            PART 5 CONTINUES
========================================== */
/* ==========================================
            VIEW HISTORY
========================================== */

function viewHistory() {

    window.location.href = "history.html";

}

/* ==========================================
        CLEAR BOOKING HISTORY
========================================== */

function clearHistory() {

    if (confirm("Are you sure you want to clear all booking history?")) {

        localStorage.removeItem("ticketHistory");

        alert("Booking history cleared successfully.");

        if (window.location.pathname.includes("history.html")) {

            location.reload();

        }

    }

}

/* ==========================================
        LOAD HISTORY (history.html)
========================================== */

function loadHistory() {

    const historyContainer = document.getElementById("historyContainer");

    if (!historyContainer) return;

    let history = JSON.parse(localStorage.getItem("ticketHistory")) || [];

    if (history.length === 0) {

        historyContainer.innerHTML = `

        <div class="no-history">

            <h2>No Booking History Found</h2>

            <p>Your booked tickets will appear here.</p>

        </div>

        `;

        return;

    }

    let html = "";

    history.reverse().forEach(function(ticket){

        html += `

        <div class="history-card">

            <h2>🚆 ${ticket.train}</h2>

            <hr>

            <p><b>Passenger :</b> ${ticket.name}</p>

            <p><b>PNR :</b> ${ticket.pnr}</p>

            <p><b>Booking ID :</b> ${ticket.bookingId}</p>

            <p><b>Journey :</b> ${ticket.from} ➜ ${ticket.to}</p>

            <p><b>Date :</b> ${ticket.journeyDate}</p>

            <p><b>Departure :</b> ${ticket.departure}</p>

            <p><b>Arrival :</b> ${ticket.arrival}</p>

            <p><b>Coach :</b> ${ticket.coach}</p>

            <p><b>Seat :</b> ${ticket.seatNumber}</p>

            <p><b>Fare :</b> ₹${ticket.fare}</p>

            <p>

            <span class="confirmed">

            ✅ Confirmed

            </span>

            </p>

        </div>

        `;

    });

    historyContainer.innerHTML = html;

}

/* ==========================================
        AUTO LOAD HISTORY
========================================== */

window.onload = function(){

    loadHistory();

};