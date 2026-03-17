document.addEventListener("DOMContentLoaded", () => {
  setYearFooter();

  const heroButton = document.getElementById("heroBookButton");
  if (heroButton) {
    heroButton.addEventListener("click", () => {
      window.location.href = "rooms.html";
    });
  }

  const quickForm = document.getElementById("quickBookingForm");
  if (quickForm) {
    quickForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const checkIn = document.getElementById("checkIn").value;
      const checkOut = document.getElementById("checkOut").value;
      const guests = parseInt(document.getElementById("guests").value, 10) || 1;

      if (!checkIn || !checkOut) {
        alert("Please select check‑in and check‑out dates.");
        return;
      }

      const nights = calculateNights(checkIn, checkOut);
      if (nights <= 0) {
        alert("Check‑out date must be after check‑in.");
        return;
      }

      // Pre-fill booking details for later steps
      saveBookingDetails({
        checkIn,
        checkOut,
        guests,
      });

      window.location.href = "rooms.html";
    });
  }
});

