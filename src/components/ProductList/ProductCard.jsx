import Badge from "../UI/Badge";

function ProductCard({ product, onClick }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      className="product-list__row product-list__row--item clickable"
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      aria-label={`View disclosure details for ${product.name}`}
    >
      <span className="product-name">{product.name}</span>
      <span>{product.category}</span>
      <span>{product.producer}</span>
      <Badge status={product.status} />
      <span className="timestamp">{product.lastUpdated}</span>
    </div>
  );
}

export default ProductCard;
