const rooms = [
  {
    id: "DLX-01",
    name: "Deluxe King Room",
    pricePerNight: 120,
    capacity: 2,
    size: "32 m²",
    bed: "1 King bed",
    image:
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
    amenities: ["City view", "Breakfast included", "High‑speed Wi‑Fi"],
  },
  {
    id: "SUP-02",
    name: "Superior Twin Room",
    pricePerNight: 95,
    capacity: 2,
    size: "26 m²",
    bed: "2 Twin beds",
    image:
      "https://images.pexels.com/photos/1395964/pexels-photo-1395964.jpeg?auto=compress&cs=tinysrgb&w=800",
    amenities: ["Work desk", "Rain shower", "Complimentary water"],
  },
  {
    id: "FAM-03",
    name: "Family Suite",
    pricePerNight: 180,
    capacity: 4,
    size: "45 m²",
    bed: "1 King & 2 Twins",
    image:
      "https://images.pexels.com/photos/262048/pexels-photo-262048.jpeg?auto=compress&cs=tinysrgb&w=800",
    amenities: ["Separate living area", "Sofa bed", "Children welcome"],
  },
  {
    id: "STD-04",
    name: "Standard Queen",
    pricePerNight: 80,
    capacity: 2,
    size: "22 m²",
    bed: "1 Queen bed",
    image:
      "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=800",
    amenities: ["Smart TV", "In‑room safe", "Tea & coffee"],
  },
  {
    id: "BUS-05",
    name: "Business Suite",
    pricePerNight: 150,
    capacity: 2,
    size: "38 m²",
    bed: "1 King bed",
    image:
      "https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=800",
    amenities: ["Dedicated workspace", "Nespresso", "Late checkout"],
  },
  {
    id: "PEN-06",
    name: "Penthouse Sky Suite",
    pricePerNight: 260,
    capacity: 3,
    size: "60 m²",
    bed: "1 King bed",
    image:
      "https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg?auto=compress&cs=tinysrgb&w=800",
    amenities: ["Panoramic view", "Private balcony", "Complimentary minibar"],
  },
];

let selectedRoom = null;
let bookingDetails = null;
let invoiceData = null;

function formatCurrency(value) {
  return `₹${value.toLocaleString("en-IN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

function calculateNights(checkIn, checkOut) {
  const inDate = new Date(checkIn);
  const outDate = new Date(checkOut);
  const diff = outDate - inDate;
  if (!diff || diff <= 0) return 0;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function renderRooms(filter = {}) {
  const { minCapacity, checkIn, checkOut } = filter;
  const container = document.getElementById("roomsGrid");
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
          ${room.amenities
            .map((a) => `<span>${a}</span>`)
            .join("")}
        </div>
        <div class="room-footer">
          <span>${nights || 1} night${
      nights === 1 ? "" : "s"
    } · Est. ${formatCurrency(subtotal)}</span>
          <button class="btn btn-secondary" data-room-id="${room.id}">
            Book this room
          </button>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

function updateSummary() {
  const summary = document.getElementById("summaryContent");
  const paymentSummary = document.getElementById("paymentSummaryContent");

  if (!selectedRoom || !bookingDetails) {
    summary.classList.add("empty");
    summary.innerHTML = "<p>No room selected yet. Choose a room to see the summary.</p>";
    paymentSummary.classList.add("empty");
    paymentSummary.innerHTML =
      "<p>Complete booking details to see final amount.</p>";
    return;
  }

  const nights = calculateNights(
    bookingDetails.checkIn,
    bookingDetails.checkOut
  );
  const base = nights * selectedRoom.pricePerNight;
  const tax = Math.round(base * 0.12);
  const total = base + tax;

  bookingDetails.nights = nights;
  bookingDetails.baseAmount = base;
  bookingDetails.taxAmount = tax;
  bookingDetails.totalAmount = total;

  const summaryHtml = `
    <div class="summary-badge">
      <span>Room:</span>
      <strong>${selectedRoom.name}</strong>
    </div>
    <div class="summary-line">
      <span>Dates</span>
      <span>${bookingDetails.checkIn} → ${
    bookingDetails.checkOut
  } (${nights} night${nights === 1 ? "" : "s"})</span>
    </div>
    <div class="summary-line">
      <span>Guests</span>
      <span>${bookingDetails.guests}</span>
    </div>
    <div class="summary-line">
      <span>Rate</span>
      <span>${formatCurrency(
        selectedRoom.pricePerNight
      )} / night</span>
    </div>
    <div class="summary-line">
      <span>Room total</span>
      <span>${formatCurrency(base)}</span>
    </div>
    <div class="summary-line">
      <span>Taxes (12%)</span>
      <span>${formatCurrency(tax)}</span>
    </div>
    <div class="summary-line summary-total">
      <span>Total (incl. tax)</span>
      <span>${formatCurrency(total)}</span>
    </div>
    <p class="summary-note">You will be able to review all details before confirming payment.</p>
  `;

  summary.classList.remove("empty");
  summary.innerHTML = summaryHtml;

  paymentSummary.classList.remove("empty");
  paymentSummary.innerHTML = `
    <div class="summary-line">
      <span>Room</span>
      <span>${selectedRoom.name}</span>
    </div>
    <div class="summary-line">
      <span>Nights</span>
      <span>${nights}</span>
    </div>
    <div class="summary-line">
      <span>Subtotal</span>
      <span>${formatCurrency(base)}</span>
    </div>
    <div class="summary-line">
      <span>Taxes</span>
      <span>${formatCurrency(tax)}</span>
    </div>
    <div class="summary-line summary-total">
      <span>Amount due</span>
      <span>${formatCurrency(total)}</span>
    </div>
  `;
}

function generateInvoiceData() {
  const now = new Date();
  const bookingId = `GST-${now.getFullYear()}${String(
    now.getMonth() + 1
  ).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${Math.floor(
    Math.random() * 9000 + 1000
  )}`;

  return {
    bookingId,
    issuedAt: now.toLocaleString(),
    guestName: bookingDetails.fullName,
    email: bookingDetails.email,
    phone: bookingDetails.phone,
    roomName: selectedRoom.name,
    roomId: selectedRoom.id,
    checkIn: bookingDetails.checkIn,
    checkOut: bookingDetails.checkOut,
    guests: bookingDetails.guests,
    nights: bookingDetails.nights,
    baseAmount: bookingDetails.baseAmount,
    taxAmount: bookingDetails.taxAmount,
    totalAmount: bookingDetails.totalAmount,
    specialRequests: bookingDetails.specialRequests,
  };
}

function renderInvoice() {
  const container = document.getElementById("invoiceCard");
  if (!invoiceData) {
    container.innerHTML =
      "<p>Invoice will appear here after successful payment.</p>";
    return;
  }

  container.innerHTML = `
    <div class="invoice-header">
      <div class="invoice-brand">
        <div class="invoice-brand-mark"></div>
        <div class="invoice-brand-text">
          <span>GrandStay Hotel</span>
          <span>Hotel & Suites</span>
        </div>
      </div>
      <div class="invoice-meta">
        <div>INVOICE #${invoiceData.bookingId}</div>
        <div>Issued: ${invoiceData.issuedAt}</div>
      </div>
    </div>

    <div class="invoice-section-title">Guest & Stay Details</div>
    <div class="invoice-grid">
      <div class="invoice-box">
        <div class="invoice-box-label">Guest</div>
        <div class="invoice-box-value">
          ${invoiceData.guestName}<br />
          <span style="color:#9ca3af; font-size:11px;">${
            invoiceData.email
          }</span><br />
          <span style="color:#9ca3af; font-size:11px;">${
            invoiceData.phone
          }</span>
        </div>
      </div>
      <div class="invoice-box">
        <div class="invoice-box-label">Stay</div>
        <div class="invoice-box-value">
          ${invoiceData.checkIn} → ${invoiceData.checkOut}<br/>
          ${invoiceData.nights} night${
    invoiceData.nights === 1 ? "" : "s"
  }, ${invoiceData.guests} guest${invoiceData.guests === 1 ? "" : "s"}
        </div>
      </div>
      <div class="invoice-box">
        <div class="invoice-box-label">Room</div>
        <div class="invoice-box-value">
          ${invoiceData.roomName}<br/>
          <span style="color:#9ca3af; font-size:11px;">Room code: ${
            invoiceData.roomId
          }</span>
        </div>
      </div>
    </div>

    <div class="invoice-section-title">Charges</div>
    <table class="invoice-table">
      <thead>
        <tr>
          <th>Description</th>
          <th style="text-align:center;">Qty</th>
          <th style="text-align:right;">Rate</th>
          <th style="text-align:right;">Amount</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Room night(s)</td>
          <td style="text-align:center;">${invoiceData.nights}</td>
          <td style="text-align:right;">${formatCurrency(
            Math.round(invoiceData.baseAmount / invoiceData.nights)
          )}</td>
          <td style="text-align:right;">${formatCurrency(
            invoiceData.baseAmount
          )}</td>
        </tr>
        <tr>
          <td>Taxes & fees (12%)</td>
          <td style="text-align:center;">—</td>
          <td style="text-align:right;">—</td>
          <td style="text-align:right;">${formatCurrency(
            invoiceData.taxAmount
          )}</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td colspan="3">Total amount (incl. tax)</td>
          <td style="text-align:right;">${formatCurrency(
            invoiceData.totalAmount
          )}</td>
        </tr>
      </tfoot>
    </table>

    ${
      invoiceData.specialRequests
        ? `
    <div class="invoice-section-title">Special Requests</div>
    <div class="invoice-box">
      <div class="invoice-box-value">${invoiceData.specialRequests
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .join("<br/>")}</div>
    </div>`
        : ""
    }

    <div class="invoice-footer">
      <div>
        <span class="status-pill">Payment received · Confirmed</span>
      </div>
      <div>Thank you for staying with GrandStay Hotel.</div>
    </div>
  `;
}

function setupEventListeners() {
  document.getElementById("year").textContent =
    new Date().getFullYear().toString();

  const roomsGrid = document.getElementById("roomsGrid");
  roomsGrid.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-room-id]");
    if (!btn) return;
    const roomId = btn.getAttribute("data-room-id");
    selectedRoom = rooms.find((r) => r.id === roomId) || null;

    const bookingSection = document.getElementById("booking");
    bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });

    updateSummary();
  });

  const quickForm = document.getElementById("quickBookingForm");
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

    renderRooms({ minCapacity: guests, checkIn, checkOut });

    document.getElementById("bookingCheckIn").value = checkIn;
    document.getElementById("bookingCheckOut").value = checkOut;
    document.getElementById("bookingGuests").value = String(guests);

    const roomsSection = document.getElementById("rooms");
    roomsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document
    .getElementById("heroBookButton")
    .addEventListener("click", () => {
      document
        .getElementById("booking")
        .scrollIntoView({ behavior: "smooth", block: "start" });
    });

  const bookingForm = document.getElementById("bookingForm");
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!selectedRoom) {
      alert("Please select a room first.");
      return;
    }

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const guests = parseInt(
      document.getElementById("bookingGuests").value,
      10
    );
    const checkIn = document.getElementById("bookingCheckIn").value;
    const checkOut = document.getElementById("bookingCheckOut").value;
    const specialRequests = document
      .getElementById("specialRequests")
      .value.trim();

    if (!fullName || !email || !phone || !checkIn || !checkOut || !guests) {
      alert("Please fill all required booking fields.");
      return;
    }

    if (guests > selectedRoom.capacity) {
      alert(
        `Selected room can host up to ${selectedRoom.capacity} guest${
          selectedRoom.capacity === 1 ? "" : "s"
        }.`
      );
      return;
    }

    const nights = calculateNights(checkIn, checkOut);
    if (nights <= 0) {
      alert("Check‑out date must be after check‑in.");
      return;
    }

    bookingDetails = {
      fullName,
      email,
      phone,
      guests,
      checkIn,
      checkOut,
      specialRequests,
    };

    updateSummary();

    document
      .getElementById("paymentSection")
      .classList.remove("hidden");
    document
      .getElementById("paymentSection")
      .scrollIntoView({ behavior: "smooth", block: "start" });
  });

  const paymentForm = document.getElementById("paymentForm");
  paymentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!selectedRoom || !bookingDetails) {
      alert("Please complete booking details first.");
      return;
    }

    const cardName = document.getElementById("cardName").value.trim();
    const cardNumber = document
      .getElementById("cardNumber")
      .value.replace(/\s+/g, "");
    const expiry = document.getElementById("expiry").value.trim();
    const cvv = document.getElementById("cvv").value.trim();

    if (!cardName || !cardNumber || !expiry || !cvv) {
      alert("Please fill all payment fields.");
      return;
    }

    if (cardNumber.length < 12) {
      alert("Please enter a valid card number (demo only).");
      return;
    }

    invoiceData = generateInvoiceData();

    document
      .getElementById("invoice")
      .classList.remove("hidden");
    renderInvoice();
    document
      .getElementById("invoice")
      .scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document
    .getElementById("printInvoiceButton")
    .addEventListener("click", () => {
      if (!invoiceData) {
        alert("No invoice to print yet.");
        return;
      }
      window.print();
    });
}

document.addEventListener("DOMContentLoaded", () => {
  renderRooms();
  setupEventListeners();
});

