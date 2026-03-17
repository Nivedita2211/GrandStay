// Shared utilities, room data, and storage helpers (used across pages)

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

function saveSelectedRoom(roomId) {
  localStorage.setItem("hotel_selectedRoomId", roomId);
}

function getSelectedRoom() {
  const id = localStorage.getItem("hotel_selectedRoomId");
  if (!id) return null;
  return rooms.find((r) => r.id === id) || null;
}

function saveBookingDetails(details) {
  localStorage.setItem("hotel_bookingDetails", JSON.stringify(details));
}

function getBookingDetails() {
  const raw = localStorage.getItem("hotel_bookingDetails");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveInvoiceData(invoice) {
  localStorage.setItem("hotel_invoiceData", JSON.stringify(invoice));
}

function getInvoiceData() {
  const raw = localStorage.getItem("hotel_invoiceData");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function setYearFooter() {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }
}

