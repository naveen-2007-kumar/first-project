// Sample events data
const events = [
  { id: 1, name: "Concert - Arijit Singh", date: "2025-12-20" },
  { id: 2, name: "Movie - Interstellar", date: "2025-12-22" },
  { id: 3, name: "Tech Conference", date: "2026-01-05" }
];

// Populate events list
const eventList = document.getElementById("eventList");
const eventSelect = document.getElementById("eventSelect");

events.forEach(event => {
  const div = document.createElement("div");
  div.className = "event-card";
  div.innerHTML = `<h3>${event.name}</h3><p>Date: ${event.date}</p>`;
  eventList.appendChild(div);

  const option = document.createElement("option");
  option.value = event.name;
  option.textContent = event.name;
  eventSelect.appendChild(option);
});

// Handle booking form
document.getElementById("bookingForm").addEventListener("submit", function(e) {
  e.preventDefault();
  
  const name = document.getElementById("name").value;
  const event = document.getElementById("eventSelect").value;
  const seats = document.getElementById("seats").value;

  const confirmationMessage = `
    ✅ Booking Successful!<br>
    Name: ${name}<br>
    Event: ${event}<br>
    Seats: ${seats}<br>
    Thank you for booking with us!
  `;

  document.getElementById("confirmationMessage").innerHTML = confirmationMessage;
  this.reset();
});