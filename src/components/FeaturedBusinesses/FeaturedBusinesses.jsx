import "./FeaturedBusinesses.css";
import businesses from "../../data/businesses";
import BusinessCard from "./BusinessCard";

function FeaturedBusinesses() {
  return (
    <section className="featured-businesses">
      <div className="section-title">
        <div>
          <p className="section-subtitle">Featured Listings</p>
          <h2>Featured Businesses</h2>
        </div>

        <button className="view-all-btn">View All →</button>
      </div>

      <div className="business-grid">
        {businesses.map((business) => (
          <BusinessCard key={business.id} business={business} />
        ))}
      </div>
    </section>
  );
}

export default FeaturedBusinesses;
