// Tournament Registration
function join(mode, fee) {
const playerName = prompt("Enter Player / Team Name:");

if (!playerName || playerName.trim() === "") {
    alert("Please enter your name!");
    return;
}

const uid = prompt("Enter Free Fire UID:");

if (!uid || uid.trim() === "") {
    alert("Please enter your Free Fire UID!");
    return;
}

const whatsapp = prompt("Enter WhatsApp Number:");

if (!whatsapp || whatsapp.trim() === "") {
    alert("Please enter your WhatsApp number!");
    return;
}

const registration = {
    id: "ANKU" + Date.now(),
    name: playerName.trim(),
    uid: uid.trim(),
    whatsapp: whatsapp.trim(),
    mode: mode,
    entryFee: fee,
    date: new Date().toLocaleString()
};

let entries = JSON.parse(
    localStorage.getItem("ankuTournamentEntries") || "[]"
);

entries.push(registration);

localStorage.setItem(
    "ankuTournamentEntries",
    JSON.stringify(entries)
);

alert(
    "Registration Saved Successfully!\n\n" +
    "Registration ID: " + registration.id +
    "\nMode: " + mode +
    "\nEntry Fee: ₹" + fee +
    "\n\nDemo only: Payment is not collected."
);

}

// Admin Password
const ADMIN_PASSWORD = "Anku@123";

// Admin Login
function adminLogin() {
const password = document.getElementById("adminPassword").value;

if (password === ADMIN_PASSWORD) {
    document.getElementById("adminDashboard").style.display = "block";
    document.getElementById("loginMessage").innerText = "Login Successful!";
    showRegistrations();
} else {
    document.getElementById("loginMessage").innerText =
        "Wrong Password!";
}

}

// Show All Registrations
function showRegistrations() {
const entries = JSON.parse(
localStorage.getItem("ankuTournamentEntries") || "[]"
);

const list = document.getElementById("registrationList");

if (entries.length === 0) {
    list.innerHTML = "<p>No registrations found.</p>";
    return;
}

list.innerHTML = "<h3>Total Players: " + entries.length + "</h3>";

entries.forEach((entry, index) => {
    const card = document.createElement("div");
    card.className = "card";

    const details = document.createElement("p");
    details.textContent =
        "Name: " + entry.name +
        " | UID: " + entry.uid +
        " | WhatsApp: " + entry.whatsapp +
        " | Mode: " + entry.mode +
        " | Fee: ₹" + entry.entryFee +
        " | Date: " + entry.date;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "DELETE";
    deleteButton.onclick = function () {
        deleteRegistration(index);
    };

    card.appendChild(details);
    card.appendChild(deleteButton);
    list.appendChild(card);
});

}

// Delete Registration
function deleteRegistration(index) {
if (!confirm("Are you sure you want to delete this registration?")) {
return;
}

let entries = JSON.parse(
    localStorage.getItem("ankuTournamentEntries") || "[]"
);

entries.splice(index, 1);

localStorage.setItem(
    "ankuTournamentEntries",
    JSON.stringify(entries)
);

showRegistrations();

}

// Admin Logout
function adminLogout() {
document.getElementById("adminDashboard").style.display = "none";
document.getElementById("adminPassword").value = "";
document.getElementById("loginMessage").innerText = "Logged Out!";
}