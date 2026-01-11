import { useState, useMemo, useEffect } from "react";
import "./ProductList.css";
import ProductCard from "./ProductCard";
import products from "../../data/mockProducts";

import Skeleton from "../UI/Skeleton";
import EmptyState from "../UI/EmptyState";

function ProductList({ onSelectProduct }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("name");
  const [loading, setLoading] = useState(true); 

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (search) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Category filter
    if (category !== "all") {
      result = result.filter((p) => p.category === category);
    }

    // Status filter
    if (status !== "all") {
      result = result.filter((p) => p.status === status);
    }

    // Sorting
    if (sort === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sort === "date") {
      result.sort(
        (a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated)
      );
    }

    return result;
  }, [search, category, status, sort]);

  return (
    <section className="product-list">
      <header className="product-list__header">
        <div>
          <h1 className="product-list__title">Product Disclosures</h1>
          <p className="product-list__subtitle">
            Structured, producer-declared product information
          </p>
        </div>

        <div className="product-list__controls">
          <input
            type="text"
            placeholder="Search products"
            aria-label="Search product disclosures"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="product-list__search"
          />

          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="product-list__select"
          >
            <option value="all">All categories</option>
            <option value="Packaging">Packaging</option>
            <option value="Materials">Materials</option>
          </select>

          <select
            aria-label="Filter by disclosure status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="product-list__select"
          >
            <option value="all">All statuses</option>
            <option value="Draft">Draft</option>
            <option value="Submitted">Submitted</option>
            <option value="Published">Published</option>
          </select>

          <select
            aria-label="Sort disclosures"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="product-list__select"
          >
            <option value="name">Sort by name</option>
            <option value="date">Sort by last updated</option>
          </select>
        </div>
      </header>

      <div className="product-list__table">
        <div className="product-list__row product-list__row--header">
          <span>Product</span>
          <span>Category</span>
          <span>Producer</span>
          <span>Status</span>
          <span>Last updated</span>
        </div>

        {loading ? (
            <Skeleton rows={4} />
            ) : filteredProducts.length === 0 ? (
            <EmptyState />
            ) : (
            filteredProducts.map((product) => (
                <ProductCard
                key={product.id}
                product={product}
                onClick={() => onSelectProduct(product)}
                />
        )))}
      </div>
    </section>
  );
}

export default ProductList;
