// Shared footer year
document.querySelectorAll("#year, .year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// Reservation form: front-end demo only (no booking is sent or stored).
const reservationForm = document.getElementById("reservationForm");
if (reservationForm) {
  const dateInput = document.getElementById("bookingDate");
  const messageBox = document.getElementById("formMessage");
  const localToday = new Date();
  const offset = localToday.getTimezoneOffset();
  const today = new Date(localToday.getTime() - offset * 60000)
    .toISOString().split("T")[0];

  dateInput.min = today;

  reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!reservationForm.checkValidity()) {
      reservationForm.reportValidity();
      return;
    }

    const name = document.getElementById("customerName").value.trim();
    const date = dateInput.value;
    const time = document.getElementById("bookingTime").value;
    const guests = document.getElementById("guests").value;

    if (date < today) {
      messageBox.textContent = "Please choose today or a future date.";
      messageBox.style.color = "#b42318";
      return;
    }

    messageBox.textContent =
      `Thank you, ${name}! Your table request for ${guests} guest(s) on ${date} at ${time} has been noted in this demo.`;
    messageBox.style.color = "#28734b";
    reservationForm.reset();
    dateInput.min = today;
  });
}

// Contact form: front-end demo only (no email is sent).
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  const feedback = document.getElementById("contactFeedback");
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }
    const name = document.getElementById("contactName").value.trim();
    feedback.textContent = `Thanks, ${name}. Your message has been captured in this demo.`;
    feedback.style.color = "#28734b";
    contactForm.reset();
  });
}
