import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Checkout() {
  const { cart } = useContext(CartContext);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>

      {cart.map((item) => (
        <div key={item.id} className="border p-2 mb-2">
          <h3>{item.title}</h3>
          <p>₹{item.price} × {item.quantity}</p>
        </div>
      ))}

      <h2 className="text-xl font-bold mt-4">
        Total: ₹{total}
      </h2>

      <button className="bg-blue-600 text-white px-6 py-2 mt-4 rounded">
        Pay Now
      </button>
    </div>
  );
}

export default Checkout;