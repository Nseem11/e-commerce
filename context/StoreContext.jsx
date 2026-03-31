import { createContext, useContext, useEffect, useState } from "react";

const StoreContext = createContext(null);

const StoreProvider=({ children })=>{
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem("favorites") || "[]"); }
    catch { return []; }
  });
  const [view, setView] = useState("shop");
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const showToast = (msg, type = "ok") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2200);
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(product.name + " added to cart");
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id));

  const changeQty = (id, delta) =>
    setCart((prev) =>
      prev.map((i) => i.id === id ? { ...i, qty: i.qty + delta } : i).filter((i) => i.qty > 0)
    );

  const clearCart = () => setCart([]);

  const toggleFavorite = (product) => {
    const isFav = favorites.some((f) => f.id === product.id);
    if (isFav) {
      setFavorites((prev) => prev.filter((f) => f.id !== product.id));
      showToast("Removed from favorites", "rm");
    } else {
      setFavorites((prev) => [...prev, product]);
      showToast(product.name + " saved!", "heart");
    }
  };

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount  = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <StoreContext.Provider value={{ cart, favorites, view, setView, addToCart, removeFromCart, changeQty, clearCart, toggleFavorite, cartTotal, cartCount, toast }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}

export default StoreProvider;