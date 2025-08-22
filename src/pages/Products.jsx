import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import "./Product.css";

function Products() {
  const [mobiles, setMobiles] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch mobiles
  async function fetchMobiles() {
    const { data, error } = await supabase.from("Mobile").select("*");
    if (error) console.error("Fetch Error:", error.message);
    else setMobiles(data);
  }

  useEffect(() => {
    fetchMobiles();
  }, []);

  // Filtered list
  const filtered = mobiles.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.model.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="products-container">
      <h1>Our Products</h1>

      {/* Search */}
      <input
        type="text"
        className="search-bar"
        placeholder="Search by name or model..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Cards */}
      <div className="card-grid">
        {filtered.map((m) => (
          <div className="card" key={m.id}>
            <h2>{m.name}</h2>
            <p>Model: {m.model}</p>
            <p className="price">${m.price}</p>
            <button className="buy-btn">Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
