import React, { useEffect, useState, useMemo } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

async function fetchTours() {
  const response = await fetch(`${API_BASE_URL}/tours`);
  if (!response.ok) throw new Error("Failed to load tours");
  return response.json();
}

async function fetchFeaturedTours() {
  const response = await fetch(`${API_BASE_URL}/tours/featured`);
  if (!response.ok) throw new Error("Failed to load featured tours");
  return response.json();
}

async function submitBooking(bookingData) {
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

function Navbar() {
  const links = [
    { label: "Home", href: "#home" },
    { label: "Destinations", href: "#destinations" },
    { label: "Tours", href: "#tours" },
    { label: "Blog", href: "#blog" },
    { label: "Contact/Booking", href: "#booking" }
  ];
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#home" className="brand">GlobeTrail</a>
        <nav>
          {links.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function TourCard({ tour }) {
  return (
    <article className="card">
      <img src={tour.imageUrl} alt={tour.title} className="card-image" />
      <div className="card-body">
        <p className="card-destination">{tour.destination}</p>
        <h3>{tour.title}</h3>
        <p>{tour.description}</p>
        <div className="card-footer">
          <span>{tour.duration}</span>
          <strong>Rs {tour.price.toLocaleString()}</strong>
        </div>
      </div>
    </article>
  );
}

function BookingForm({ tours }) {
  const initialForm = {
    fullName: "",
    email: "",
    phone: "",
    travellers: 1,
    tourId: "",
    travelDate: "",
    message: ""
  };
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
      const payload = { ...formData, travellers: Number(formData.travellers) };
      await submitBooking(payload);
      setStatus({ type: "success", text: "Your booking request has been sent." });
      setFormData(initialForm);
    } catch (error) {
      setStatus({ type: "error", text: error.message });
    }
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <input type="text" name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} required />
      <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
      <input type="tel" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} required />
      <input type="number" name="travellers" placeholder="Travellers" value={formData.travellers} min="1" onChange={handleChange} required />
      <select name="tourId" value={formData.tourId} onChange={handleChange} required disabled={isDisabled}>
        <option value="">Select Tour</option>
        {tours.map((tour) => (
          <option key={tour._id} value={tour._id}>{tour.title} - {tour.destination}</option>
        ))}
      </select>
      <input type="date" name="travelDate" value={formData.travelDate} onChange={handleChange} required />
      <textarea name="message" placeholder="Message (optional)" value={formData.message} onChange={handleChange} />
      <button type="submit" disabled={isDisabled}>Book Now</button>
      {status.text && <p className={status.type}>{status.text}</p>}
    </form>
  );
}

export default function App() {
  const [tours, setTours] = useState([]);
  const [featuredTours, setFeaturedTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const [allTours, featured] = await Promise.all([fetchTours(), fetchFeaturedTours()]);
        setTours(allTours);
        setFeaturedTours(featured);
      } catch (err) {
        setError("Could not load tours right now.");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <>
      <Navbar />
      <section id="home" className="hero">
        <div className="container">
          <p className="eyebrow">Travel & Tour Booking</p>
          <h1>Explore Beautiful Places With Easy Booking</h1>
          <p>Choose your dream destination, compare tour packages, and book your next adventure in minutes.</p>
          <a href="#booking" className="cta-button">Start Booking</a>
        </div>
      </section>
      <section id="tours" className="tours">
        <div className="container">
          <h2>All Tours</h2>
          {loading ? <p>Loading tours...</p> : error ? <p>{error}</p> : (
            <div className="tour-list">
              {tours.map((tour) => <TourCard key={tour._id} tour={tour} />)}
            </div>
          )}
        </div>
      </section>
      <section id="booking" className="booking">
        <div className="container">
          <h2>Book Your Tour</h2>
          <BookingForm tours={tours} />
        </div>
      </section>
    </>
  );
}
