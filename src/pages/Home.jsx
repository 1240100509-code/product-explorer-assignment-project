import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useDebounce } from "../hooks/useDebounce";
import { useCart } from "../context/CartContext";
export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [categories, setCategories] = useState([]);
  const [addedId, setAddedId] = useState(null);
  const debouncedSearch = useDebounce(search, 500);
  const { dispatch } = useCart();

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories").then(r => r.json()).then(d => setCategories(d));
  }, []);

  useEffect(() => {
    setLoading(true);
    let url = "https://dummyjson.com/products?limit=100";
    if (category !== "all") url = `https://dummyjson.com/products/category/${category}?limit=100`;
    if (debouncedSearch) url = `https://dummyjson.com/products/search?q=${debouncedSearch}&limit=100`;
    fetch(url).then(r => r.json()).then(d => { setProducts(d.products); setLoading(false); });
  }, [category, debouncedSearch]);

  const handleAdd = (p) => { dispatch({ type: "ADD", product: p }); setAddedId(p.id); setTimeout(() => setAddedId(null), 1000); };
  if (loading) return <h2 style={{ textAlign: "center" }}>Loading... ⏳</h2>;
  return <div style={{ padding: 20 }}>
    <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
      <input onChange={e => setSearch(e.target.value)} placeholder="Search products..." style={{ flex: 1, padding: 12, borderRadius: 10 }} />
      <select onChange={e => { setCategory(e.target.value); setSearch(""); }} style={{ padding: 12, borderRadius: 10 }}>
        <option value="all">All Categories</option>
        {categories.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
      </select>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 15 }}>
      {products.map(p => (
        <div key={p.id} style={{ background: "white", padding: 15, borderRadius: 12, textAlign: "center", boxShadow: "0 2px 8px #ddd" }}>
          <Link to={`/product/${p.id}`}><img src={p.thumbnail} width="100%" style={{ borderRadius: 10 }} /></Link>
          <h3>{p.title}</h3><p>{p.category} | ⭐ {p.rating}</p><p><b>${p.price}</b></p>
          <button onClick={() => handleAdd(p)} style={{ background: addedId === p.id ? "green" : "#2563eb", color: "white", width: "100%", padding: 10, borderRadius: 8, border: "none" }}>{addedId === p.id ? "✅ Added!" : "Add to Cart"}</button>
        </div>
      ))}
    </div>
  </div>;
}