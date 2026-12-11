import { useState } from "react";
import { useCart } from "../context/CartContext";
export default function CartSidebar({ open, onClose }) {
  const { cart, dispatch, total } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [ordered, setOrdered] = useState(false);

  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = cart.length > 0 ? 200 : 0;
  const grandTotal = totalPrice + delivery;

  const placeOrder = () => {
    if (!name || !phone || !address) { alert("Please enter your name,phone number and address!"); return; }
    setOrdered(true);
    setTimeout(() => {
      dispatch({ type: "CLEAR" });
      setOrdered(false); setShowCheckout(false);
      setName(""); setPhone(""); setAddress("");
      onClose();
      alert("🎉 your order has been placed,thanks! " + name);
    }, 1000);
  };

  if (!open) return null;
  return <>
    <div onClick={onClose} style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", zIndex: 99 }}></div>
    <div style={{ position: "fixed", top: 0, right: 0, width: 340, height: "100%", background: "white", zIndex: 100, padding: 20, overflowY: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>🛒 My Cart ({total})</h2>
        <button onClick={onClose} style={{ background: "black", color: "white", border: "none", borderRadius: "50%", width: 30, height: 30 }}>X</button>
      </div>

      {cart.length === 0 ? <p>Cart is empty!</p> : cart.map(i => (
        <div key={i.id} style={{ display: "flex", gap: 10, marginBottom: 15, borderBottom: "1px solid #eee", paddingBottom: 10 }}>
          <img src={i.thumbnail} width={60} height={60} style={{ borderRadius: 8, objectFit: "cover" }} />
          <div style={{ flex: 1 }}>
            <b>{i.title}</b><br />${i.price} x {i.qty} = <b>${(i.price * i.qty).toFixed(2)}</b><br />
            <button onClick={() => dispatch({ type: "UPDATE", id: i.id, qty: Math.max(1, i.qty - 1) })}>-</button> {i.qty} <button onClick={() => dispatch({ type: "UPDATE", id: i.id, qty: i.qty + 1 })}>+</button>
            <button onClick={() => dispatch({ type: "REMOVE", id: i.id })} style={{ marginLeft: 10, background: "red", color: "white", border: "none", borderRadius: 5 }}>Remove</button>
          </div>
        </div>
      ))}

      {cart.length > 0 && <>
        <div style={{ background: "#f8f8f8", padding: 12, borderRadius: 10 }}>
          <p>Subtotal: ${totalPrice.toFixed(2)}</p>
          <p>Delivery: ${delivery}</p>
          <h3>Total: ${grandTotal.toFixed(2)}</h3>
        </div>

        {!showCheckout ?
          <button onClick={() => setShowCheckout(true)} style={{ width: "100%", padding: 12, background: "green", color: "white", border: "none", borderRadius: 10, marginTop: 10, fontWeight: "bold" }}>Checkout →</button>
          :
          <div style={{ marginTop: 15 }}>
            <h3>Delivery Details</h3>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your Name" style={{ width: "100%", padding: 10, marginBottom: 8, borderRadius: 8, border: "1px solid #ccc" }} />
            <input value={phone} onChange={e => setPhone(e.target.value)} placeholder=" Enter your Phone Number" style={{ width: "100%", padding: 10, marginBottom: 8, borderRadius: 8, border: "1px solid #ccc" }} />
            <textarea value={address} onChange={e => setAddress(e.target.value)} placeholder="Enter your Full Address" style={{ width: "100%", padding: 10, marginBottom: 8, borderRadius: 8, border: "1px solid #ccc" }} />
            <select style={{ width: "100%", padding: 10, marginBottom: 10, borderRadius: 8 }}>
              <option>Cash on Delivery</option><option>JazzCash</option><option>Bank Transfer</option>
            </select>
            <button onClick={placeOrder} style={{ width: "100%", padding: 12, background: "#2563eb", color: "white", border: "none", borderRadius: 10, fontWeight: "bold" }}>{ordered ? "Placing Order... ⏳" : "✅ Place Order - $" + grandTotal.toFixed(2)}</button>
          </div>
        }
        <button onClick={() => dispatch({ type: "CLEAR" })} style={{ width: "100%", padding: 10, background: "#eee", border: "none", borderRadius: 8, marginTop: 10 }}>Clear Cart</button>
      </>}
    </div>
  </>;
}