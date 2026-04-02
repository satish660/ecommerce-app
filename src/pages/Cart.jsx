import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();
  const { cart, removeFromCart, increaseQty, decreaseQty } = useContext(CartContext);
  const total = cart.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);

return (
  <div>
    <h1>Your Cart</h1>

    {cart.length === 0 ? (
      <p>Cart is empty</p>
    ) : (
      <>
        {cart.map((item) => (
          <div key={item.id} style={{
            border: "1px solid gray",
            margin: "10px",
            padding: "10px"
          }}>
            <h3>{item.title}</h3>
            <p>₹{item.price}</p>
            <p>Quantity: {item.quantity}</p>

            <button onClick={() => increaseQty(item.id)}>+</button>
            <button onClick={() => decreaseQty(item.id)}>-</button>
            <button onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </div>
        ))}

        {/* ✅ TOTAL OUTSIDE LOOP */}
        <h2 className="text-xl font-bold mt-4">
          Total: ₹{total}
        </h2>

        {/* ✅ CHECKOUT BUTTON */}
        <button
          onClick={() => navigate("/checkout")}
          className="bg-green-600 text-white px-6 py-2 mt-4 rounded"
        >
          Proceed to Checkout
        </button>
      </>
    )}
  </div>
);
}

export default Cart;