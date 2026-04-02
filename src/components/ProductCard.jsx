import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div 
  onClick={() => navigate(`/product/${product.id}`)}
  className="border rounded-lg shadow-md p-4 w-60 hover:shadow-lg cursor-pointer"
>
      <img src={product.image} width="150" />
      <h3>{product.title}</h3>
      <p>₹{product.price}</p>
      <button
        onClick={(e) => {
          e.stopPropagation();
          addToCart(product);
        }}
        className="bg-yellow-500 text-white px-4 py-2 mt-2 rounded hover:bg-yellow-600"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;