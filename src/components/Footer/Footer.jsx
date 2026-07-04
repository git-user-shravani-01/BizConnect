import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        {/* Logo */}
        <div className="footer-logo">
          <h2>
            <FaMapMarkerAlt /> BizConnect
          </h2>

          <p>
            India's trusted platform to discover businesses, services & products
            in your locality.
          </p>

          <div className="socials">
            <FaFacebookF />
            <FaInstagram />
            <FaTwitter />
            <FaLinkedinIn />
          </div>
        </div>

        {/* Discover */}
        <div>
          <h3>Discover</h3>

          <a href="#">Businesses</a>
          <a href="#">Services</a>
          <a href="#">Products</a>
          <a href="#">Categories</a>
          <a href="#">Cities</a>
        </div>

        {/* Business */}
        <div>
          <h3>For Businesses</h3>

          <a href="#">Register Business</a>
          <a href="#">Pricing</a>
          <a href="#">Advertise</a>
          <a href="#">Business Verification</a>
          <a href="#">Business Dashboard</a>
        </div>

        {/* Company */}
        <div>
          <h3>Company</h3>

          <a href="#">About Us</a>
          <a href="#">Careers</a>
          <a href="#">Blog</a>
          <a href="#">Press</a>
          <a href="#">Contact</a>
        </div>

        {/* Support */}
        <div>
          <h3>Support</h3>

          <a href="#">Help Center</a>
          <a href="#">FAQs</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
        </div>

        {/* App Download */}
        <div className="download-section">
          <h3>Download Our App</h3>

          <img
            src="./src/assets/google-play.png"
            alt="Google Play"
            className="store-btn"
          />

          <img
            src="./src/assets/app-store.jpg"
            alt="App Store"
            className="store-btn"
          />

          <img src="./src/assets/qr.png" alt="QR Code" className="qr-code" />
        </div>
      </div>

      <hr />

      <p className="copyright">© 2026 BizConnect India. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;
