import "./BusinessBanner.css";
import {
  FaSearch,
  FaPhoneAlt,
  FaStore,
  FaBullhorn,
  FaStar,
  FaChartLine,
  FaWhatsapp,
  FaShieldAlt,
} from "react-icons/fa";

function BusinessBanner() {
  return (
    <section className="business-banner">
      <div className="banner-left">
        <img
          src="./src/assets/business-owner.jpeg"
          alt="Business Owner"
          className="owner-image"
        />

        <div className="card visitors">
          <div className="visitor-top">
            <p>Business Visitors</p>

            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbGUnkAZDNWnwt_6lAyx_tVUH8SrWuCPszJYsw4YW8EPww0XcAMuQKin5R&s=10"
              className="graph"
              alt="graph"
            />
          </div>

          <h3>12,543</h3>
        </div>

        <div className="card enquiries">
          <p>Enquiries</p>

          <h3>842</h3>

          <div className="avatars">
            <img src="./src/assets/user3.jpeg" alt="" />
            <img src="./src/assets/user2.jpeg" alt="" />
            <img src="./src/assets/user3.jpeg" alt="" />
          </div>
        </div>
      </div>

      <div className="banner-right">
        <h1>Grow Your Business with BizConnect</h1>

        <p>
          Join thousands of businesses getting discovered by customers every
          day.
        </p>

        <div className="features">
          <div>
            <FaSearch />
            <span>Increase Visibility</span>
          </div>

          <div>
            <FaPhoneAlt />
            <span>Generate Leads</span>
          </div>

          <div>
            <FaStore />
            <span>Showcase Services</span>
          </div>

          <div>
            <FaBullhorn />
            <span>Promote Products</span>
          </div>

          <div>
            <FaStar />
            <span>Customer Reviews</span>
          </div>

          <div>
            <FaChartLine />
            <span>Analytics Dashboard</span>
          </div>

          <div>
            <FaWhatsapp />
            <span>WhatsApp Leads</span>
          </div>

          <div>
            <FaShieldAlt />
            <span>Business Verification</span>
          </div>
        </div>

        <div className="buttons">
          <button className="green-btn">Register Your Business</button>

          <button className="white-btn">View Plans & Pricing</button>
        </div>
      </div>
    </section>
  );
}

export default BusinessBanner;
