import { createContext, useContext, useReducer, useEffect } from "react";
const CartContext = createContext();
function reducer(state, action) {
  if (action.type === "ADD") {
    const found = state.find(i => i.id === action.product.id);
    if (found) return state.map(i => i.id === action.product.id ? { ...i, qty: i.qty + 1 } : i);
    return [...state, { ...action.product, qty: 1 }];
  }
  if (action.type === "REMOVE") return state.filter(i => i.id !== action.id);
  if (action.type === "UPDATE") return state.map(i => i.id === action.id ? { ...i, qty: action.qty } : i);
  if (action.type === "CLEAR") return [];
  return state;
}
export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(reducer, [], () => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => { localStorage.setItem("cart", JSON.stringify(cart)); }, [cart]);
  const total = cart.reduce((s, i) => s + i.qty, 0);
  return <CartContext.Provider value={{ cart, dispatch, total }}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);