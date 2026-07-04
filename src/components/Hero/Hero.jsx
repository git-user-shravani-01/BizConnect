import "./Hero.css";
import heroImage from "../../assets/hero.png";
import { FaUtensils } from "react-icons/fa";
import { GiComb } from "react-icons/gi";
import { FaOilCan } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <span className="hero-tag">India's #1 Local Business Directory</span>

        <h1>
          Discover Every
          <br />
          Business, Service &
          <br />
          Product Near You
        </h1>

        <p>
          From roadside stalls to India's leading brands, BizConnect helps you
          find trusted businesses, professional services, and products in your
          locality—all in one place.
        </p>
      </div>

      <div className="hero-right">
        {/* Restaurant Card */}
        <div className="floating-card restaurant">
          <div className="icon">
            <FaUtensils />
          </div>

          <div>
            <h4>Prince Automotive</h4>
            <p>Open • ⭐ 4.8</p>
          </div>
        </div>

        {/* Salon Card */}
        <div className="floating-card salon">
          <div className="icon">
            <GiComb />
          </div>

          <div>
            <h4>Hair Spa</h4>
            <p>Beauty Salon</p>
          </div>
        </div>

        {/* Engine Oil Card */}
        <div className="floating-card oil">
          <div className="icon">
            <FaOilCan />
          </div>

          <div>
            <h4>Engine Oil</h4>
            <p>Automobile</p>
          </div>
        </div>

        <img src={heroImage} alt="Hero" className="hero-image" />
      </div>
    </section>
  );
}

export default Hero;
