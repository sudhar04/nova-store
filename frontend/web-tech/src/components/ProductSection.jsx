import { useCallback, useEffect, useMemo, useState } from "react";
import {
  FaStar,
  FaHeart,
  FaShoppingCart,
  FaSearch,
  FaSlidersH,
  FaArrowRight,
} from "react-icons/fa";
import { Link, useLocation, useSearchParams } from "react-router-dom";

import api from "../services/api";

const ProductSection = ({
  onAddToCart,
  searchTerm = "",
  onSearchChange = () => {},
}) => {
  const [products, setProducts] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [sortOption, setSortOption] = useState("default");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minimumRating, setMinimumRating] = useState("0");

  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const isShopPage = location.pathname === "/shop";
  const requestedCategory = searchParams.get("category") || "All";

  const [selectedCategory, setSelectedCategory] = useState(
    requestedCategory
  );

  // Fetch products from the existing backend API.
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/products");
      const payload = response?.data ?? response;

      // Supports the existing API response format and an array response.
      const fetchedProducts = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.products)
          ? payload.products
          : Array.isArray(payload?.data)
            ? payload.data
            : null;

      if (!fetchedProducts) {
        console.error("Unexpected products API response:", response);
        throw new Error("Invalid products response from server");
      }

      setProducts(fetchedProducts);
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

  // Keep the selected category in sync with the URL.
  useEffect(() => {
    setSelectedCategory(requestedCategory);
  }, [requestedCategory]);

  // Get categories from the products returned by the backend.
  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(
        products
          .map((product) => String(product.category || "").trim())
          .filter(Boolean)
      ),
    ];
  }, [products]);

  // Apply search, category, price, rating and sorting filters.
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase().trim();

      result = result.filter((product) => {
        const name = String(product.name || "").toLowerCase();
        const category = String(product.category || "").toLowerCase();

        return name.includes(search) || category.includes(search);
      });
    }

    if (selectedCategory !== "All") {
      result = result.filter(
        (product) =>
          String(product.category || "").toLowerCase() ===
          selectedCategory.toLowerCase()
      );
    }

    if (minPrice !== "") {
      result = result.filter(
        (product) => Number(product.price) >= Number(minPrice)
      );
    }

    if (maxPrice !== "") {
      result = result.filter(
        (product) => Number(product.price) <= Number(maxPrice)
      );
    }

    if (Number(minimumRating) > 0) {
      result = result.filter(
        (product) => Number(product.rating || 0) >= Number(minimumRating)
      );
    }

    switch (sortOption) {
      case "low-high":
        result.sort((a, b) => Number(a.price) - Number(b.price));
        break;

      case "high-low":
        result.sort((a, b) => Number(b.price) - Number(a.price));
        break;

      case "rating":
        result.sort(
          (a, b) => Number(b.rating || 0) - Number(a.rating || 0)
        );
        break;

      case "name":
        result.sort((a, b) =>
          String(a.name || "").localeCompare(String(b.name || ""))
        );
        break;

      default:
        break;
    }

    return result;
  }, [
    products,
    searchTerm,
    selectedCategory,
    sortOption,
    minPrice,
    maxPrice,
    minimumRating,
  ]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);

    const nextParams = new URLSearchParams(searchParams);

    if (category === "All") {
      nextParams.delete("category");
    } else {
      nextParams.set("category", category);
    }

    setSearchParams(nextParams);
  };

  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const clearFilters = () => {
    onSearchChange("");
    setSortOption("default");
    setMinPrice("");
    setMaxPrice("");
    setMinimumRating("0");
    handleCategoryChange("All");
  };

  if (loading) {
    return (
      <section className="container nova-products-section text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading products...</span>
        </div>
        <p className="mt-3 text-muted">Loading products...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="container nova-products-section text-center">
        <p className="text-danger">{error}</p>
        <button
          type="button"
          className="btn btn-outline-primary"
          onClick={fetchProducts}
        >
          Try Again
        </button>
      </section>
    );
  }

  return (
    <section
      className="container nova-products-section"
      id="products"
    >
      {/* Heading */}
      <div className="nova-section-heading">
        <div>
          <span className="nova-section-label">
            {isShopPage ? "EXPLORE OUR COLLECTION" : "HANDPICKED FOR YOU"}
          </span>

          <h2>
            {isShopPage ? "Shop All Products" : "Featured Products"}
          </h2>

          <p>
            {isShopPage
              ? "Discover technology that fits your lifestyle."
              : "Explore our latest and best-selling technology."}
          </p>
        </div>

        {!isShopPage && (
          <Link to="/shop" className="nova-view-all">
            View All <FaArrowRight />
          </Link>
        )}
      </div>

      {/* Search and sorting */}
      <div className="nova-product-toolbar">
        <div className="nova-search-box">
          <FaSearch />

          <input
            type="search"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            aria-label="Search products"
          />
        </div>

        <div className="nova-sort-box">
          <label htmlFor="product-sort">Sort by:</label>

          <select
            id="product-sort"
            className="form-select"
            value={sortOption}
            onChange={(event) => setSortOption(event.target.value)}
          >
            <option value="default">Recommended</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </div>

      <div className="nova-shop-layout">
        {/* Sidebar filters on Shop page */}
        {isShopPage && (
          <aside className="nova-filter-sidebar">
            <div className="nova-filter-heading">
              <h5>
                <FaSlidersH /> Filters
              </h5>

              <button type="button" onClick={clearFilters}>
                Clear all
              </button>
            </div>

            <div className="nova-filter-group">
              <h6>Categories</h6>

              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={`nova-filter-category ${
                    selectedCategory.toLowerCase() === category.toLowerCase()
                      ? "active"
                      : ""
                  }`}
                  onClick={() => handleCategoryChange(category)}
                >
                  <span>{category === "All" ? "All Categories" : category}</span>
                  {selectedCategory.toLowerCase() === category.toLowerCase() && (
                    <span>✓</span>
                  )}
                </button>
              ))}
            </div>

            <div className="nova-filter-group">
              <h6>Price Range (₹)</h6>

              <div className="nova-price-inputs">
                <input
                  type="number"
                  min="0"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(event) => setMinPrice(event.target.value)}
                  aria-label="Minimum price"
                />

                <span>–</span>

                <input
                  type="number"
                  min="0"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(event) => setMaxPrice(event.target.value)}
                  aria-label="Maximum price"
                />
              </div>
            </div>

            <div className="nova-filter-group">
              <h6>Customer Rating</h6>

              <select
                className="form-select"
                value={minimumRating}
                onChange={(event) => setMinimumRating(event.target.value)}
                aria-label="Minimum customer rating"
              >
                <option value="0">All Ratings</option>
                <option value="4">4 stars & above</option>
                <option value="3">3 stars & above</option>
                <option value="2">2 stars & above</option>
                <option value="1">1 star & above</option>
              </select>
            </div>
          </aside>
        )}

        {/* Product results */}
        <div className="nova-product-results">
          <div className="nova-results-count">
            <span>
              Showing <strong>{filteredProducts.length}</strong> of{" "}
              <strong>{products.length}</strong> products
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="nova-empty-products">
              <h5>No products found</h5>
              <p>Try changing your search or filters.</p>

              <button
                type="button"
                className="btn btn-primary"
                onClick={clearFilters}
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="row g-3 g-md-4">
              {filteredProducts.map((product) => {
                const isFavorite = favorites.includes(product.id);
                const productPrice = Number(product.price) || 0;

                return (
                  <div
                    className="col-6 col-md-4 col-xl-4"
                    key={product.id}
                  >
                    <article className="nova-product-card">
                      <div className="nova-product-image-wrapper">
                        {product.badge && (
                          <span className="nova-product-badge">
                            {product.badge}
                          </span>
                        )}

                        <button
                          type="button"
                          className={`nova-wishlist-btn ${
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

                        <Link
                          to={`/product/${product.id}`}
                          className="nova-product-image-link"
                          aria-label={`View ${product.name || "product"} details`}
                        >
                          <img
                            src={product.image || "/placeholder.png"}
                            alt={product.name || "Product"}
                            className="nova-product-image"
                            loading="lazy"
                          />
                        </Link>
                      </div>

                      <div className="nova-product-info">
                        <small className="nova-product-category">
                          {product.category || "Technology"}
                        </small>

                        <Link
                          to={`/product/${product.id}`}
                          className="nova-product-title"
                        >
                          {product.name || "Unnamed Product"}
                        </Link>

                        <div className="nova-product-rating">
                          <FaStar />
                          <span>{Number(product.rating) || 0}</span>
                          <small>({product.reviews ?? 0} reviews)</small>
                        </div>

                        <div className="nova-product-price">
                          ₹{productPrice.toLocaleString("en-IN")}
                        </div>

                        <button
                          type="button"
                          className="nova-add-cart-btn"
                          onClick={() => onAddToCart?.(product)}
                        >
                          <FaShoppingCart />
                          Add to Cart
                        </button>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;


