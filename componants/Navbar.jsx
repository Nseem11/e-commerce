import { useStore } from "../context/StoreContext";


const Navbar=()=>{
  const { cartCount, favorites, view, setView } = useStore();
  return (
    <nav className="navbar">
      <div className="navbar-brand">nseem<span>Shop</span></div>
      <div className="navbar-nav">
        <button className={`nav-btn ${view === "shop" ? "active" : ""}`} onClick={() => setView("shop")}>
          Shop
        </button>
        <button className={`nav-btn ${view === "favorites" ? "active" : ""}`} onClick={() => setView("favorites")}>
          ❤️ Saved {favorites.length > 0 && <span className="badge">{favorites.length}</span>}
        </button>
        <button className={`nav-btn ${view === "cart" ? "active" : ""}`} onClick={() => setView("cart")}>
          🛒 Cart {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </button>
      </div>
    </nav>
  );
}
export default Navbar;