const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
}

const reservationForm = document.getElementById("reservationForm");
const reservationMessage = document.getElementById("reservationMessage");

if (reservationForm && reservationMessage) {
    reservationForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const dateValue = document.getElementById("reservationDate").value;
        const guests = Number(document.getElementById("guests").value);
        const selectedDate = new Date(`${dateValue}T00:00:00`);
        const today = new Date();

        today.setHours(0, 0, 0, 0);

        if (!name || !dateValue) {
            reservationMessage.textContent = "Veuillez remplir tous les champs.";
            return;
        }

        if (Number.isNaN(selectedDate.getTime()) || selectedDate < today) {
            reservationMessage.textContent = "Choisissez une date valide.";
            return;
        }

        if (!Number.isInteger(guests) || guests < 1 || guests > 12) {
            reservationMessage.textContent = "Le nombre de personnes doit être entre 1 et 12.";
            return;
        }

        reservationMessage.textContent =
            `Merci ${name} ! Votre demande pour ${guests} personne(s) est validée.`;
        reservationForm.reset();
    });
}
