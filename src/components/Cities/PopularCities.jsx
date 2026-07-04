import "./PopularCities.css";

import cities from "../../data/cities";
import CityCard from "./CityCard";

function PopularCities() {
  return (
    <section className="popular-cities">
      <h2>Popular Cities</h2>

      <div className="cities-grid">
        {cities.map((city) => (
          <CityCard key={city.id} city={city} />
        ))}
      </div>
    </section>
  );
}

export default PopularCities;
