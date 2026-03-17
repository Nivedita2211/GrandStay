function renderRoomsPage(filter = {}) {
  const { minCapacity, checkIn, checkOut } = filter;
  const container = document.getElementById("roomsGrid");
  if (!container) return;
  container.innerHTML = "";

  rooms.forEach((room) => {
    if (minCapacity && room.capacity < minCapacity) return;

    const nights = checkIn && checkOut ? calculateNights(checkIn, checkOut) : 1;
    const subtotal = nights * room.pricePerNight;

    const card = document.createElement("article");
    card.className = "room-card";
    card.innerHTML = `
      <div class="room-image-wrapper">
        <img src="${room.image}" alt="${room.name}" loading="lazy" />
        <span class="room-tag">${room.capacity} guest${
      room.capacity > 1 ? "s" : ""
    } · ${room.size}</span>
      </div>
      <div class="room-body">
        <div class="room-title">
          <h3>${room.name}</h3>
          <span class="room-price">${formatCurrency(
            room.pricePerNight
          )}<span style="font-size:10px; color:#9ca3af">/night</span></span>
        </div>
        <div class="room-meta">${room.bed}</div>
        <div class="room-amenities">
          ${room.amenities.map((a) => `<span>${a}</span>`).join("")}
        </div>
        <div class="room-footer">
          <span>${nights || 1} night${
      nights === 1 ? "" : "s"
    } · Est. ${formatCurrency(subtotal)}</span>
          <button class="btn btn-secondary" data-room-id="${room.id}">
            Select room
          </button>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setYearFooter();

  const existingBooking = getBookingDetails();
  if (existingBooking) {
    const { checkIn, checkOut, guests } = existingBooking;
    if (checkIn) document.getElementById("roomsCheckIn").value = checkIn;
    if (checkOut) document.getElementById("roomsCheckOut").value = checkOut;
    if (guests) document.getElementById("roomsGuests").value = guests;
    renderRoomsPage({
      minCapacity: guests,
      checkIn,
      checkOut,
    });
  } else {
    renderRoomsPage();
  }

  const filterButton = document.getElementById("roomsFilterButton");
  filterButton.addEventListener("click", () => {
    const checkIn = document.getElementById("roomsCheckIn").value;
    const checkOut = document.getElementById("roomsCheckOut").value;
    const guests = parseInt(
      document.getElementById("roomsGuests").value,
      10
    ) || 1;

    if (checkIn && checkOut) {
      const nights = calculateNights(checkIn, checkOut);
      if (nights <= 0) {
        alert("Check‑out date must be after check‑in.");
        return;
      }
    }

    // Save latest filters as part of booking details
    const base = existingBooking || {};
    saveBookingDetails({
      ...base,
      checkIn: checkIn || base.checkIn,
      checkOut: checkOut || base.checkOut,
      guests,
    });

    renderRoomsPage({
      minCapacity: guests,
      checkIn,
      checkOut,
    });
  });

  const roomsGrid = document.getElementById("roomsGrid");
  roomsGrid.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-room-id]");
    if (!btn) return;
    const roomId = btn.getAttribute("data-room-id");
    saveSelectedRoom(roomId);
    window.location.href = "payment.html";
  });
});

