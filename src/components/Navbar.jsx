import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
export default function Navbar({ onCartClick }) {
  const { total } = useCart();
  return <nav style={{ display: "flex", justifyContent: "space-between", padding: 15, background: "black", color: "white", position: "sticky", top: 0, zIndex: 50 }}>
    <Link to="/" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Product Explorer</Link>
    <button onClick={onCartClick} style={{ background: "white", color: "black", border: "none", padding: "6px 15px", borderRadius: 20, fontWeight: "bold", cursor: "pointer" }}>🛒 Cart: {total}</button>
  </nav>;
}