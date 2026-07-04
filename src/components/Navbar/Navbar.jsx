import "./Navbar.css";
import { FiChevronDown, FiShoppingCart } from "react-icons/fi";
import { useCart } from "../../context/CartContext";
function Navbar() {
  const { totalItems } = useCart();

  const handleCartClick = () => {
    if (totalItems === 0) {
      alert("Your cart is empty!");
      return;
    }

    document.getElementById("cart")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        <div className="logo-icon">📍</div>

        <div className="logo-text">
          <h2>BizConnect</h2>
          <span>INDIA</span>
        </div>
      </div>

      {/* Navigation */}
      <ul className="nav-links">
        <li>Home</li>
        <li>Categories</li>
        <li>Cities</li>
        <li>Offers</li>
        <li>For Business</li>
        <li>Pricing</li>
        <li>About Us</li>
        <li>Contact Us</li>
      </ul>

      {/* Right Side */}
      <div className="nav-buttons">
        <button className="download-btn">⬇ Download App</button>

        <div className="cart-icon" onClick={handleCartClick}>
          <FiShoppingCart />

          {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
        </div>

        <button className="login-btn">Login</button>

        <button className="register-btn">Register</button>
      </div>
    </nav>
  );
}

export default Navbar;
