import "./BusinessCard.css";

import {
  FaStar,
  FaHeart,
  FaPhone,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaCheckCircle,
} from "react-icons/fa";

function BusinessCard({ business }) {
  return (
    <div className="business-card">
      <div className="image-box">
        <img
          src={business.image}
          alt={business.name}
          className="business-image"
        />

        <span className="featured-tag">Featured</span>

        <button className="wishlist-btn">
          <FaHeart />
        </button>
      </div>

      <div className="business-content">
        <h3>{business.name}</h3>

        <div className="rating-row">
          <FaStar className="star" />

          <span>{business.rating}</span>

          <span className="reviews">({business.reviews})</span>

          <span className="verified">
            <FaCheckCircle />
            Verified
          </span>
        </div>

        <p className="category">{business.category}</p>

        <p className="distance">
          <FaMapMarkerAlt />
          2.1 km • Pune
        </p>

        <p className="status">{business.status}</p>

        <div className="card-buttons">
          <button>
            <FaPhone />
          </button>

          <button>
            <FaWhatsapp />
          </button>

          <button>⌖</button>
        </div>
      </div>
    </div>
  );
}

export default BusinessCard;
