import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import TourCard from "./components/TourCard";
import BookingForm from "./components/BookingForm";
import { fetchFeaturedTours, fetchTours } from "./api";

const blogPosts = [
  {
    title: "Top 7 Packing Tips for First-Time Travelers",
    summary: "A quick checklist to travel light and smart for any destination."
  },
  {
    title: "How to Plan a Budget-Friendly Holiday",
    summary: "Simple steps to cut travel costs without compromising the experience."
  },
  {
    title: "Best Time to Visit Popular Indian Destinations",
    summary: "Month-by-month suggestions for beaches, mountains, and heritage cities."
  }
];

const destinations = ["Goa", "Manali", "Jaipur", "Kerala", "Ladakh", "Andaman"];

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
          <p>
            Choose your dream destination, compare tour packages, and book your next adventure in minutes.
          </p>
          <a href="#booking" className="cta-button">
            Start Booking
          </a>
        </div>
      </section>

      <section id="destinations" className="section">
        <div className="container">
          <h2>Destinations</h2>
          <div className="destination-grid">
            {destinations.map((name) => (
              <div key={name} className="destination-pill">
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="tours" className="section muted">
        <div className="container">
          <h2>Tours / Packages</h2>
          {loading ? <p>Loading tour packages...</p> : null}
          {error ? <p className="error-text">{error}</p> : null}
          <div className="card-grid">
            {(featuredTours.length ? featuredTours : tours).map((tour) => (
              <TourCard key={tour._id} tour={tour} />
            ))}
          </div>
        </div>
      </section>

      <section id="blog" className="section">
        <div className="container">
          <h2>Blog / Travel Guide</h2>
          <div className="blog-grid">
            {blogPosts.map((post) => (
              <article key={post.title} className="blog-card">
                <h3>{post.title}</h3>
                <p>{post.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="booking" className="section muted">
        <div className="container booking-layout">
          <div>
            <h2>Contact / Booking</h2>
            <p>
              Fill in your details and our team will contact you with full itinerary and confirmation.
            </p>
            <p>Email: hello@globetrail.com</p>
            <p>Phone: +91 98765 43210</p>
          </div>
          <BookingForm tours={tours} />
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>Copyright {new Date().getFullYear()} GlobeTrail. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
