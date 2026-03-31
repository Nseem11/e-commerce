import { useStore } from "../context/StoreContext";


const Favorites=()=>{
  const { favorites, toggleFavorite, addToCart, setView } = useStore();

  if (!favorites.length) return (
    <div className="page">
      <h1 className="page-title">Saved Items</h1>
      <div className="empty-state">
        <div className="icon">🤍</div>
        <p>No favorites yet</p>
        <button onClick={() => setView("shop")}>Explore Products</button>
      </div>
    </div>
  );

  return (
    <div className="page">
      <h1 className="page-title">Saved Items</h1>
      <div className="fav-grid">
        {favorites.map((p) => (
          <div className="fav-card" key={p.id}>
            <div className="fav-card-img"><img src={p.image} alt={p.name} /></div>
            <div className="fav-card-body">
              <div className="name">{p.name}</div>
              <div className="price">${p.price}</div>
              <div className="fav-card-actions">
                <button className="fav-add-btn" onClick={() => addToCart(p)}>Add to Cart</button>
                <button className="fav-rm-btn" onClick={() => toggleFavorite(p)}>✕</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;