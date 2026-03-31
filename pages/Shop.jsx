import ProductCard from "../componants/ProductCard";
import PRODUCTS from "../data/products";


const Shop =()=>{
  return (
    <div className="shop">
      <div className="shop-header">
        <h1>New Collection</h1>
        <p>{PRODUCTS.length} curated pieces</p>
      </div>
      <div className="product-grid">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default Shop;