import "./Categories.css";
import categories from "../../data/categories";
import CategoryCard from "./CategoryCard";

function Categories() {
  return (
    <section className="categories">
      <div className="section-header">
        <h2>Popular Categories</h2>

        <a href="/">View All Categories →</a>
      </div>

      <div className="categories-grid">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}

export default Categories;
