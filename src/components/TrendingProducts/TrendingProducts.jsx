import "./TrendingProducts.css";

import products from "../../data/products";
import ProductCard from "./ProductCard";

import { FaArrowRight } from "react-icons/fa";

function TrendingProducts() {
  return (
    <section className="trending-products">
      <div className="products-header">
        <div>
          <p className="section-subtitle">Featured Collection</p>
          <h2>Trending Products</h2>
        </div>

        <button className="view-btn">
          View All
          <FaArrowRight />
        </button>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default TrendingProducts;
