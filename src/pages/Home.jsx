import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { useState } from "react";

function Home() {
  const [search, setSearch] = useState("");
  const { cart } = useContext(CartContext);

  return (
    <div>
      <h1>All Products</h1>
      <h2>Cart Items: {cart.length}</h2>

      {/* 🔍 SEARCH INPUT */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 mb-4 w-full rounded"
      />

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {products
  .filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )
  .map((p) => (
    <ProductCard key={p.id} product={p} />
  ))}
      </div>
    </div>
  );
}

export default Home;