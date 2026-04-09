const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export async function fetchTours() {
  const response = await fetch(`${API_BASE_URL}/tours`);
  if (!response.ok) throw new Error("Failed to load tours");
  return response.json();
}

export async function fetchFeaturedTours() {
  const response = await fetch(`${API_BASE_URL}/tours/featured`);
  if (!response.ok) throw new Error("Failed to load featured tours");
  return response.json();
}

export async function submitBooking(bookingData) {
  const response = await fetch(`${API_BASE_URL}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookingData)
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Booking failed");
  }

  return data;
}
