import "./ProductDetail.css";
import DisclosureSummary from "./DisclosureSummary";
import VersionHistory from "./VersionHistory";
import Disclaimer from "./Disclaimer";

function ProductDetail({ product, onBack }) {
  return (
    <section className="product-detail">
      <button className="back-button" 
        onClick={onBack}
        aria-label="Return to product disclosure list" 
        >
        ← Back to product list
      </button>

      <header className="product-detail__header">
        <h1>{product.name}</h1>
        <p className="meta">
          {product.category} • {product.producer} • {product.status}
        </p>
      </header>

      <DisclosureSummary disclosure={product.disclosure} />
      <VersionHistory versions={product.versions} />
      <Disclaimer />
    </section>
  );
}

export default ProductDetail;
