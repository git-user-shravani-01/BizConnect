import "./CategoryCard.css";

function CategoryCard({ category }) {
  const Icon = category.icon;

  return (
    <div className="category-card">
      <div
        className="category-icon"
        style={{
          background: category.color,
          color: category.iconColor,
        }}
      >
        <Icon />
      </div>

      <h4>{category.name}</h4>

      <p>{category.count}</p>
    </div>
  );
}

export default CategoryCard;
