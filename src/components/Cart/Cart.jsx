import "./Cart.css";
import { useCart } from "../../context/CartContext";

function Cart() {
  const { cart, increaseQuantity, decreaseQuantity, removeItem, totalPrice } =
    useCart();

  return (
    <section id="cart" className="cart-section">
      <div className="cart-header">
        <h2>Shopping Cart</h2>
        <p>{cart.length} Item(s)</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h3>Your cart is empty</h3>
          <p>Add products from the Trending Products section.</p>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-info">
                  <h3>{item.name}</h3>

                  <p>{item.category}</p>

                  <h4>₹{item.price}</h4>
                </div>

                <div className="quantity-box">
                  <button onClick={() => decreaseQuantity(item.id)}>-</button>

                  <span>{item.quantity}</span>

                  <button onClick={() => increaseQuantity(item.id)}>+</button>
                </div>

                <h3 className="subtotal">₹{item.price * item.quantity}</h3>

                <button
                  className="remove-btn"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <h2>Total</h2>

            <h1>₹{totalPrice}</h1>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
