import { useMemo, useState } from "react";
import { submitBooking } from "../api";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  travellers: 1,
  tourId: "",
  travelDate: "",
  message: ""
};

export default function BookingForm({ tours }) {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", text: "" });
  const isDisabled = useMemo(() => tours.length === 0, [tours]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ type: "", text: "" });

    try {
      const payload = {
        ...formData,
        travellers: Number(formData.travellers)
      };
      await submitBooking(payload);
      setStatus({ type: "success", text: "Your booking request has been sent." });
      setFormData(initialForm);
    } catch (error) {
      setStatus({ type: "error", text: error.message });
    }
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="fullName"
        placeholder="Full Name"
        value={formData.fullName}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        type="tel"
        name="phone"
        placeholder="Phone"
        value={formData.phone}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="travellers"
        min="1"
        placeholder="No. of Travellers"
        value={formData.travellers}
        onChange={handleChange}
        required
      />
      <select
        name="tourId"
        value={formData.tourId}
        onChange={handleChange}
        required
        disabled={isDisabled}
      >
        <option value="">Select a Tour Package</option>
        {tours.map((tour) => (
          <option key={tour._id} value={tour._id}>
            {tour.title}
          </option>
        ))}
      </select>
      <input
        type="date"
        name="travelDate"
        value={formData.travelDate}
        onChange={handleChange}
        required
      />
      <textarea
        name="message"
        placeholder="Special requests (optional)"
        rows="4"
        value={formData.message}
        onChange={handleChange}
      />
      <button type="submit" disabled={isDisabled}>
        Book Now
      </button>
      {status.text ? <p className={`form-status ${status.type}`}>{status.text}</p> : null}
    </form>
  );
}
