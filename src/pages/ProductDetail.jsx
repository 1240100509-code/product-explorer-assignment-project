import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
export default function ProductDetail() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const { dispatch } = useCart();
  useEffect(() => { fetch(`https://dummyjson.com/products/${id}`).then(r => r.json()).then(setP); }, [id]);
  if (!p) return <h2 style={{ textAlign: "center" }}>Loading... ⏳</h2>;
  return <div style={{ maxWidth: 600, margin: "30px auto", background: "white", padding: 20, borderRadius: 15, textAlign: "center" }}>
    <img src={p.thumbnail} width="100%" style={{ borderRadius: 12 }} />
    <h1>{p.title}</h1><p>{p.description}</p><h2>${p.price} | ⭐ {p.rating}</h2>
    <button onClick={() => dispatch({ type: "ADD", product: p })} style={{ background: "green", color: "white", padding: "12px 20px", borderRadius: 10, border: "none" }}>Add to Cart</button>
    <br /><br /><Link to="/">← Back to Products</Link>
  </div>;
}