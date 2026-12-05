import { useCallback, useEffect, useMemo, useState } from "react";
import {
  FaStar,
  FaHeart,
  FaShoppingCart,
  FaSearch,
} from "react-icons/fa";

import type { Product } from "../types";
import api from "../services/api";

interface ProductSectionProps {
  onAddToCart: (product: Product) => void;
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

type SortOption = "default" | "low-high" | "high-low" | "rating";

const ProductSection = ({
  onAddToCart,
  searchTerm,
  onSearchChange,
}: ProductSectionProps) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search, category and sorting states
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState<SortOption>("default");

  // Fetch products from backend API
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/products");
      const fetchedProducts = response.data?.products;

      setProducts(
        Array.isArray(fetchedProducts) ? fetchedProducts : []
      );
    } catch (err) {
      console.error("Product fetching error:", err);
      setError("Unable to load products. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Get unique product categories
  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(
        products
          .map((product) => product.category)
          .filter(Boolean)
      ),
    ];
  }, [products]);

  // Search, filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search by product name or category
    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase().trim();

      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(search) ||
          product.category.toLowerCase().includes(search)
      );
    }

    // Filter by category
    if (selectedCategory !== "All") {
      result = result.filter(
        (product) => product.category === selectedCategory
      );
    }

    // Sort products
    switch (sortOption) {
      case "low-high":
        result.sort(
          (a, b) => Number(a.price) - Number(b.price)
        );
        break;

      case "high-low":
        result.sort(
          (a, b) => Number(b.price) - Number(a.price)
        );
        break;

      case "rating":
        result.sort(
          (a, b) => Number(b.rating) - Number(a.rating)
        );
        break;

      default:
        break;
    }

    return result;
  }, [products, searchTerm, selectedCategory, sortOption]);

  // Wishlist functionality
  const toggleFavorite = (id: number) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  // Loading state
  if (loading) {
    return (
      <section className="container section-padding text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading products...</p>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="container section-padding text-center">
        <p className="text-danger">{error}</p>
        <button
          type="button"
          className="btn btn-outline-primary"
          onClick={fetchProducts}
        >
          Retry
        </button>
      </section>
    );
  }

  return (
    <section className="container section-padding" id="products">
      {/* Section heading */}
      <div className="section-heading">
        <div>
          <h2>Featured Products</h2>
          <p className="text-muted">
            Explore our best-selling products
          </p>
        </div>

        <a href="#products">View All →</a>
      </div>

      {/* Search, category and sorting */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-5">
          <div className="input-group">
            <span className="input-group-text">
              <FaSearch />
            </span>

            <input
              type="search"
              className="form-control"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search products"
            />
          </div>
        </div>

        <div className="col-6 col-md-3">
          <select
            className="form-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label="Filter by category"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "All" ? "All Categories" : category}
              </option>
            ))}
          </select>
        </div>

        <div className="col-6 col-md-4">
          <select
            className="form-select"
            value={sortOption}
            onChange={(e) =>
              setSortOption(e.target.value as SortOption)
            }
            aria-label="Sort products"
          >
            <option value="default">Default Sorting</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Product count */}
      <p className="text-muted mb-3">
        Showing {filteredProducts.length} of {products.length} products
      </p>

      {/* Product listing */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-5">
          <h5>No products found</h5>
          <p className="text-muted">
            Try another search or category.
          </p>

          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={() => {
              onSearchChange("");
              setSelectedCategory("All");
              setSortOption("default");
            }}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="row g-3 g-md-4">
          {filteredProducts.map((product) => {
            const isFavorite = favorites.includes(product.id);

            return (
              <div
                className="col-6 col-md-4 col-lg-3"
                key={product.id}
              >
                <div className="product-card h-100">
                  {/* Product image */}
                  <div className="product-image-wrapper">
                    {product.badge && (
                      <span className="product-badge">
                        {product.badge}
                      </span>
                    )}

                    {/* Wishlist button */}
                    <button
                      type="button"
                      className={`wishlist-btn ${
                        isFavorite ? "active" : ""
                      }`}
                      onClick={() => toggleFavorite(product.id)}
                      aria-label={
                        isFavorite
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                      aria-pressed={isFavorite}
                    >
                      <FaHeart />
                    </button>

                    <img
                      src={product.image || "/placeholder.png"}
                      alt={product.name}
                      className="product-image"
                      loading="lazy"
                    />
                  </div>

                  {/* Product details */}
                  <div className="product-info">
                    <small className="text-muted">
                      {product.category}
                    </small>

                    <h6>{product.name}</h6>

                    <div className="rating">
                      <FaStar />
                      <span>{Number(product.rating) || 0}</span>
                      <small>
                        ({product.reviews ?? "0"})
                      </small>
                    </div>

                    <div className="product-bottom">
                      <h5>
                        ₹
                        {Number(product.price).toLocaleString("en-IN")}
                      </h5>
                    </div>

                    {/* Add to cart */}
                    <button
                      type="button"
                      className="btn btn-primary w-100 add-cart-btn"
                      onClick={() => onAddToCart(product)}
                    >
                      <FaShoppingCart className="me-2" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default ProductSection;
