export default function TourCard({ tour }) {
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
