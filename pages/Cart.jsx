import { useStore } from "../context/StoreContext";


const Cart=()=>{
  const { cart, removeFromCart, changeQty, clearCart, cartTotal, setView } = useStore();

  if (!cart.length) return (
    <div className="page">
      <h1 className="page-title">Your Cart</h1>
      <div className="empty-state">
        <div className="icon">🛒</div>
        <p>Your cart is empty</p>
        <button onClick={() => setView("shop")}>Continue Shopping</button>
      </div>
    </div>
  );

  return (
    <div className="page">
      <h1 className="page-title">Your Cart</h1>
      <div className="cart-list">
        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <img className="cart-thumb" src={item.image} alt={item.name} />
            <div className="cart-info">
              <div className="cat">{item.category}</div>
              <div className="name">{item.name}</div>
            </div>
            <div className="qty-ctrl">
              <button className="qty-btn" onClick={() => changeQty(item.id, -1)}>−</button>
              <span className="qty-num">{item.qty}</span>
              <button className="qty-btn" onClick={() => changeQty(item.id, +1)}>+</button>
            </div>
            <div className="item-total">${(item.price * item.qty).toLocaleString()}</div>
            <button className="remove-btn" onClick={() => removeFromCart(item.id)}>✕</button>
          </div>
        ))}
      </div>
      <div className="cart-footer">
        <div>
          <div className="total-label">Order Total</div>
          <div className="total-price">${cartTotal.toLocaleString()}</div>
        </div>
        <div className="cart-actions">
          <button className="clear-btn" onClick={clearCart}>Clear Cart</button>
          <button className="checkout-btn">Checkout →</button>
        </div>
      </div>
    </div>
  );
}

export default Cart;