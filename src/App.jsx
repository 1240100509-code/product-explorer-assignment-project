import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import CartSidebar from "./components/CartSidebar";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  return <CartProvider><BrowserRouter>
    <Navbar onCartClick={() => setCartOpen(true)} />
    <CartSidebar open={cartOpen} onClose={() => setCartOpen(false)} />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/product/:id" element={<ProductDetail />} />
    </Routes>
  </BrowserRouter></CartProvider>;
}