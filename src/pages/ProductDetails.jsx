import { useParams } from "react-router-dom";
import products from "../data/products";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const product = products.find(p => p.id === Number(id));

  if (!product) return <h1>Product not found</h1>;

  return (
    <div className="p-6 flex gap-10">
      <img src={product.image} className="w-80" />

      <div>
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <p className="text-green-600 text-xl mt-2">₹{product.price}</p>

        <button
          onClick={() => addToCart(product)}
          className="bg-yellow-500 text-white px-6 py-2 mt-4 rounded hover:bg-yellow-600"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;