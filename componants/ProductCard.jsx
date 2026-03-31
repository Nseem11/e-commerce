import { useStore } from "../context/StoreContext";


const ProductCard=({ product })=>{
  const { addToCart, toggleFavorite, favorites } = useStore();
  const isFav = favorites.some((f) => f.id === product.id);
  return (
    <div className="card">
      <div className="card-img">
        <img src={product.image} alt={product.name} />
        <button className={`fav-btn ${isFav ? "active" : ""}`} onClick={() => toggleFavorite(product)}>
          {isFav ? "❤️" : "🤍"}
        </button>
      </div>
      <div className="card-body">
        <span className="card-category">{product.category}</span>
        <div className="card-name">{product.name}</div>
        <div className="card-rating"><span>★</span> {product.rating}</div>
        <div className="card-footer">
          <span className="card-price">${product.price}</span>
          <button className="add-btn" onClick={() => addToCart(product)}>+ Cart</button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;