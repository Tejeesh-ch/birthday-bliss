
// ========================================
// BACKEND API
// ========================================

const API_URL = "/api/guests";
const EVENT_API_URL = "/api/event";

// ========================================
// EVENT SETTINGS
// ========================================

const birthdayName = document.getElementById("birthdayName");
const eventDate = document.getElementById("eventDate");
const eventTime = document.getElementById("eventTime");
const eventVenue = document.getElementById("eventVenue");
const eventAddress = document.getElementById("eventAddress");
const eventMessage = document.getElementById("eventMessage");

const saveEventSettings = document.getElementById("saveEventSettings");
const settingsMessage = document.getElementById("settingsMessage");

const defaultEvent = {
    name: "",
    date: "",
    time: "",
    venue: "",
    address: "",
    message: "Join us for a wonderful birthday celebration!"
};

let currentEvent = { ...defaultEvent };

// The administrator key is requested when saving.
// Never place your actual key in this public JavaScript file.
let adminKey = null;

// ========================================
// FORMAT DATE
// ========================================

function formatDate(dateString) {
    if (!dateString) return "Date not selected";

    const date = new Date(dateString + "T00:00:00");

    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

// ========================================
// FORMAT TIME
// ========================================

function formatTime(timeString) {
    if (!timeString) return "Time not selected";

    const [hours, minutes] = timeString.split(":");
    const date = new Date();

    date.setHours(Number(hours), Number(minutes), 0, 0);

    return date.toLocaleTimeString("en-IN", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    });
}

// ========================================
// DISPLAY EVENT SETTINGS
// ========================================

function displayEventSettings() {
    birthdayName.value = currentEvent.name;
    eventDate.value = currentEvent.date;
    eventTime.value = currentEvent.time;
    eventVenue.value = currentEvent.venue;
    eventAddress.value = currentEvent.address;
    eventMessage.value = currentEvent.message;

    updateInvitation();
}

// ========================================
// LOAD SHARED EVENT SETTINGS
// ========================================

async function loadEventSettings() {
    try {
        const response = await fetch(EVENT_API_URL);

        if (!response.ok) {
            throw new Error("Could not load shared event.");
        }

        const savedEvent = await response.json();

        currentEvent = savedEvent
            ? { ...defaultEvent, ...savedEvent }
            : { ...defaultEvent };

        displayEventSettings();

    } catch (error) {
        console.error("Event loading error:", error);

        currentEvent = { ...defaultEvent };
        displayEventSettings();

        settingsMessage.textContent =
            "Unable to load shared event details. Please try again.";
    }
}

// ========================================
// SAVE SHARED EVENT SETTINGS - ADMIN ONLY
// ========================================

saveEventSettings.addEventListener("click", async function () {

    if (
        !birthdayName.value.trim() ||
        !eventDate.value ||
        !eventTime.value ||
        !eventVenue.value.trim() ||
        !eventAddress.value.trim() ||
        !eventMessage.value.trim()
    ) {
        settingsMessage.textContent =
            "Please fill in all event details.";
        return;
    }

    const selectedDate = new Date(eventDate.value + "T00:00:00");

    if (selectedDate < new Date(new Date().toDateString())) {
        settingsMessage.textContent =
            "Please select an upcoming date.";
        return;
    }

    const newEvent = {
        name: birthdayName.value.trim(),
        date: eventDate.value,
        time: eventTime.value,
        venue: eventVenue.value.trim(),
        address: eventAddress.value.trim(),
        message: eventMessage.value.trim()
    };

    if (!adminKey) {
        adminKey = window.prompt(
            "Enter your administrator key to save event details:"
        );
    }

    if (!adminKey) {
        settingsMessage.textContent =
            "Administrator access is required to save changes.";
        return;
    }

    settingsMessage.textContent = "Saving event details...";
    saveEventSettings.disabled = true;

    try {
        const response = await fetch(EVENT_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-admin-key": adminKey
            },
            body: JSON.stringify(newEvent)
        });

        const result = await response.json();

        if (!response.ok) {
            if (response.status === 403) {
                adminKey = null;
            }

            throw new Error(
                result.message || "Unable to save event details."
            );
        }

        currentEvent = newEvent;
        updateInvitation();

        settingsMessage.textContent =
            "Your shared invitation details have been saved!";

    } catch (error) {
        console.error("Event saving error:", error);

        settingsMessage.textContent = error.message;

    } finally {
        saveEventSettings.disabled = false;
    }
});

// ========================================
// GOOGLE MAPS PREVIEW AND DIRECTIONS
// ========================================

function updateDirections() {

    const button = document.getElementById("venueDirections");
    const mapContainer = document.getElementById("venueMapContainer");
    const mapFrame = document.getElementById("venueMap");

    if (currentEvent.address && currentEvent.address.trim()) {

        const address = encodeURIComponent(currentEvent.address);

        button.href =
            "https://www.google.com/maps/search/?api=1&query=" +
            address;

        button.style.display = "inline-block";

        mapFrame.src =
            "https://maps.google.com/maps?q=" +
            address +
            "&output=embed";

        mapContainer.style.display = "block";

    } else {

        button.removeAttribute("href");
        button.style.display = "none";

        mapFrame.removeAttribute("src");
        mapContainer.style.display = "none";
    }
}

// ========================================
// UPDATE INVITATION
// ========================================

function updateInvitation() {

    document.getElementById("cardBirthdayName").textContent =
        currentEvent.name || "Birthday Celebration";

    document.getElementById("cardDate").textContent =
        formatDate(currentEvent.date);

    document.getElementById("cardTime").textContent =
        formatTime(currentEvent.time);

    document.getElementById("cardVenue").textContent =
        currentEvent.venue || "Venue to be announced";

    document.getElementById("cardAddress").textContent =
        currentEvent.address || "Address to be announced";

    document.getElementById("cardMessage").textContent =
        currentEvent.message;

    document.getElementById("detailsDate").textContent =
        formatDate(currentEvent.date);

    document.getElementById("detailsTime").textContent =
        formatTime(currentEvent.time);

    document.getElementById("detailsVenue").textContent =
        currentEvent.venue || "To be announced";

    document.getElementById("detailsAddress").textContent =
        currentEvent.address || "To be announced";

    updateDirections();
    updateCountdown();
}

// ========================================
// COUNTDOWN
// ========================================

function updateCountdown() {

    if (!currentEvent.date || !currentEvent.time) {
        ["days", "hours", "minutes", "seconds"].forEach(id => {
            document.getElementById(id).textContent = "00";
        });

        return;
    }

    const targetDate = new Date(
        currentEvent.date + "T" + currentEvent.time + ":00"
    );

    const difference = targetDate.getTime() - Date.now();

    if (difference <= 0) {
        ["days", "hours", "minutes", "seconds"].forEach(id => {
            document.getElementById(id).textContent = "00";
        });

        return;
    }

    document.getElementById("days").textContent =
        String(Math.floor(difference / 86400000)).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(Math.floor(difference / 3600000) % 24).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(Math.floor(difference / 60000) % 60).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(Math.floor(difference / 1000) % 60).padStart(2, "0");
}

setInterval(updateCountdown, 1000);

// ========================================
// WHATSAPP SHARING
// ========================================

document.getElementById("shareInvitation").addEventListener("click", function () {

    if (
        !currentEvent.name ||
        !currentEvent.date ||
        !currentEvent.venue ||
        !currentEvent.address
    ) {
        document.getElementById("invitationMessage").textContent =
            "Please complete and save your event details first.";

        return;
    }

    const websiteLink = window.location.href.split("#")[0];

    const mapsLink =
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(currentEvent.address);

    const message = `
🎀 YOU ARE INVITED! 🎀

${currentEvent.name}

${currentEvent.message}

📅 Date: ${formatDate(currentEvent.date)}
🕒 Time: ${formatTime(currentEvent.time)}
🏛️ Venue: ${currentEvent.venue}
📍 Address: ${currentEvent.address}

🗺️ Directions: ${mapsLink}

View invitation:
${websiteLink}
`;

    window.open(
        "https://wa.me/?text=" + encodeURIComponent(message),
        "_blank",
        "noopener,noreferrer"
    );
});

// ========================================
// COPY INVITATION LINK
// ========================================

document.getElementById("copyInvitationLink").addEventListener("click", async function () {

    const message = document.getElementById("invitationMessage");

    try {
        await navigator.clipboard.writeText(
            window.location.href.split("#")[0]
        );

        message.textContent = "Invitation link copied successfully!";

    } catch (error) {
        message.textContent =
            "Please copy the link from your browser address bar.";
    }
});

// ========================================
// GUEST REGISTRATION
// ========================================

const guestForm = document.getElementById("guestForm");
const registrationMessage = document.getElementById("registrationMessage");
const guestCount = document.getElementById("guestCount");
const guestListContainer = document.getElementById("guestListContainer");

// LOAD GUESTS

async function loadGuests() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Guest loading failed");
        }

        const guests = await response.json();

        guestListContainer.replaceChildren();

        if (guests.length === 0) {
            guestListContainer.textContent =
                "No guests registered yet.";
        } else {
            guests.forEach((guest, index) => {

                const card = document.createElement("div");
                card.className = "guest-card";

                const name = document.createElement("h4");
                name.textContent = `${index + 1}. ${guest.name}`;

                card.appendChild(name);
                guestListContainer.appendChild(card);
            });
        }

        await loadGuestCount();

    } catch (error) {
        guestListContainer.textContent =
            "Unable to load guests. Check that the server is running.";
    }
}

// LOAD GUEST COUNT

async function loadGuestCount() {
    try {
        const response = await fetch(`${API_URL}/count`);

        if (!response.ok) {
            throw new Error("Count loading failed");
        }

        const data = await response.json();

        guestCount.textContent =
            `Total Registered Guests: ${data.total}`;

    } catch (error) {
        guestCount.textContent =
            "Total Registered Guests: unavailable";
    }
}

// REGISTER GUEST

guestForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const name = document.getElementById("guestName").value.trim();
    const email = document.getElementById("guestEmail").value.trim();

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email })
        });

        const result = await response.json();

        registrationMessage.textContent = result.message;

        if (response.ok) {
            registrationMessage.style.color = "green";
            guestForm.reset();
            await loadGuests();
        } else {
            registrationMessage.style.color = "red";
        }

    } catch (error) {
        registrationMessage.textContent =
            "Unable to register. Check that the server is running.";

        registrationMessage.style.color = "red";
    }
});

// ========================================
// START WEBSITE
// ========================================

loadEventSettings();
loadGuests();
