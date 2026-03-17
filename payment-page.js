let selectedRoom = null;
let bookingDetails = null;
let invoiceData = null;

function updateSummaryPaymentPage() {
  const summary = document.getElementById("summaryContent");
  const paymentSummary = document.getElementById("paymentSummaryContent");

  if (!selectedRoom || !bookingDetails) {
    summary.classList.add("empty");
    summary.innerHTML =
      "<p>No room selected yet. Go back to the rooms page to choose one.</p>";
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
    <p class="summary-note">You will be able to print this invoice after successful payment.</p>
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

function generateInvoiceDataPaymentPage() {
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

function renderInvoicePaymentPage() {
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

document.addEventListener("DOMContentLoaded", () => {
  setYearFooter();

  selectedRoom = getSelectedRoom();
  bookingDetails = getBookingDetails() || {};

  if (!selectedRoom) {
    alert("No room selected. Please choose a room first.");
    window.location.href = "rooms.html";
    return;
  }

  if (!bookingDetails.checkIn || !bookingDetails.checkOut) {
    // no dates yet, but allow user to fill them here
    bookingDetails.checkIn = bookingDetails.checkIn || "";
    bookingDetails.checkOut = bookingDetails.checkOut || "";
  }

  // Pre-fill booking form if we already have details
  if (bookingDetails.fullName)
    document.getElementById("fullName").value = bookingDetails.fullName;
  if (bookingDetails.email)
    document.getElementById("email").value = bookingDetails.email;
  if (bookingDetails.phone)
    document.getElementById("phone").value = bookingDetails.phone;
  if (bookingDetails.guests)
    document.getElementById("bookingGuests").value = bookingDetails.guests;
  if (bookingDetails.checkIn)
    document.getElementById("bookingCheckIn").value = bookingDetails.checkIn;
  if (bookingDetails.checkOut)
    document.getElementById("bookingCheckOut").value = bookingDetails.checkOut;
  if (bookingDetails.specialRequests)
    document.getElementById("specialRequests").value =
      bookingDetails.specialRequests;

  updateSummaryPaymentPage();

  const bookingForm = document.getElementById("bookingForm");
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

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

    saveBookingDetails(bookingDetails);
    updateSummaryPaymentPage();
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

    invoiceData = generateInvoiceDataPaymentPage();
    saveInvoiceData(invoiceData);

    document
      .getElementById("invoice")
      .classList.remove("hidden");
    renderInvoicePaymentPage();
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
});

