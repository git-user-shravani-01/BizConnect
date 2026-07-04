import "./UpdateCard.css";
import { FaHeart } from "react-icons/fa";

function UpdateCard({ update }) {
  return (
    <div className="update-card">
      {/* Left Content */}
      <div className="update-content">
        <h3>{update.title}</h3>

        <p>{update.description}</p>

        <span
          className={`update-badge ${
            update.badge === "Offer"
              ? "offer"
              : update.badge === "New Product"
                ? "product"
                : "service"
          }`}
        >
          {update.badge}
        </span>

        <small>{update.time}</small>
      </div>

      {/* Right Image */}
      <div className="update-image">
        <img src={update.image} alt={update.title} />

        <button className="heart-btn">
          <FaHeart />
        </button>
      </div>
    </div>
  );
}

export default UpdateCard;
