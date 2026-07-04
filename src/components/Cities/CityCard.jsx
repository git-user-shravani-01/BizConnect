import "./CityCard.css";

function CityCard({ city }) {
  return (
    <div
      className="city-card"
      style={{
        backgroundImage: `url(${city.image})`,
      }}
    >
      <div className="overlay">
        <h3>{city.name}</h3>
        <p>{city.businesses}</p>
      </div>
    </div>
  );
}

export default CityCard;
