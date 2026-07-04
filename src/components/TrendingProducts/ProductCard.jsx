import "./ProductCard.css";
import { useCart } from "../../context/CartContext";
import { FaStar, FaShoppingCart } from "react-icons/fa";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>

        <h3>{product.name}</h3>

        <div className="product-rating">
          <FaStar />
          <span>{product.rating}</span>
        </div>

        <div className="product-footer">
          <h4>₹{product.price}</h4>

          <button className="cart-btn" onClick={() => addToCart(product)}>
            <FaShoppingCart />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
