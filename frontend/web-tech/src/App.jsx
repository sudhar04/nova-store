import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";
import axios from "axios";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import CategorySection from "./components/CategorySection.jsx";
import ProductSection from "./components/ProductSection.jsx";
import Cart from "./components/Cart.jsx";
import Footer from "./components/Footer.jsx";
import MyOrders from "./components/MyOrders.jsx";

import api from "./services/api.js";

/* =========================================
   PRODUCT DETAILS PAGE
========================================= */

function ProductDetailsPage({ onAddToCart, onBuyNow }) {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/products/${id}`);
        const payload = response?.data ?? response;

        const fetchedProduct =
          payload?.product ??
          payload?.data?.product ??
          payload?.data ??
          payload;

        if (!fetchedProduct || !fetchedProduct.id) {
          throw new Error("Product not found.");
        }

        if (isMounted) {
          setProduct(fetchedProduct);
        }
      } catch (err) {
        console.error("Product details error:", err);

        if (isMounted) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load product details."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProduct();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <section className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Loading product details...</p>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="container py-5 text-center">
        <h3>Product unavailable</h3>
        <p className="text-danger">{error || "Product not found."}</p>
        <Link to="/shop" className="btn btn-primary">
          Back to Shop
        </Link>
      </section>
    );
  }

  const price = Number(product.price) || 0;

  return (
    <section className="container nova-details-section">
      <div className="nova-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/shop">Shop</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <div className="row g-4 g-lg-5">
        <div className="col-lg-6">
          <div className="nova-details-image">
            <img
              src={product.image || "/placeholder.png"}
              alt={product.name || "Product"}
            />
          </div>
        </div>

        <div className="col-lg-6">
          <div className="nova-details-info">
            <span className="nova-details-category">
              {product.category || "Technology"}
            </span>

            <h1>{product.name}</h1>

            <div className="nova-details-rating">
              <span>★</span>
              <strong>{Number(product.rating) || 0}</strong>
              <small>({product.reviews ?? 0} reviews)</small>
            </div>

            <div className="nova-details-price">
              ₹{price.toLocaleString("en-IN")}
            </div>

            {product.description && (
              <p className="nova-details-description">
                {product.description}
              </p>
            )}

            <div className="nova-details-divider" />

            <div className="nova-quantity-row">
              <strong>Quantity</strong>

              <div className="nova-quantity-control">
                <button
                  type="button"
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  −
                </button>

                <span>{quantity}</span>

                <button
                  type="button"
                  onClick={() => setQuantity((value) => Math.min(100, value + 1))}
                  disabled={quantity >= 100}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            <div className="nova-details-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onAddToCart(product, quantity)}
              >
                Add to Cart
              </button>

              <button
                type="button"
                className="btn btn-outline-primary"
                onClick={() => onBuyNow(product, quantity)}
              >
                Buy Now
              </button>
            </div>

            <div className="nova-details-benefits">
              <p>✓ Secure checkout</p>
              <p>✓ Quality technology products</p>
              <p>✓ Customer support available</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================
   LOGIN AND REGISTER PAGE
========================================= */

function LoginPage({
  user,
  authMode,
  setAuthMode,
  name,
  setName,
  email,
  setEmail,
  password,
  setPassword,
  loading,
  errorMessage,
  message,
  onSubmit,
  onLogout,
}) {
  if (user) {
    return (
      <section className="container nova-auth-section">
        <div className="nova-auth-card">
          <h2>My Account</h2>

          <div className="alert alert-success mt-4">
            Welcome, <strong>{user.name}</strong>
            <br />
            {user.email}
          </div>

          <Link to="/orders" className="btn btn-primary w-100 mb-3">
            View My Orders
          </Link>

          <button
            type="button"
            className="btn btn-outline-danger w-100"
            onClick={onLogout}
          >
            Logout
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="container nova-auth-section">
      <div className="nova-auth-card">
        <span className="nova-section-label">WELCOME TO NOVA STORE</span>

        <h2>
          {authMode === "login" ? "Welcome Back!" : "Create Your Account"}
        </h2>

        <p className="text-muted">
          {authMode === "login"
            ? "Login to continue shopping."
            : "Register to start shopping with us."}
        </p>

        {errorMessage && (
          <div className="alert alert-danger">{errorMessage}</div>
        )}

        {message && (
          <div className="alert alert-info">{message}</div>
        )}

        <form onSubmit={onSubmit}>
          {authMode === "register" && (
            <div className="mb-3">
              <label htmlFor="customerName" className="form-label">
                Full Name
              </label>

              <input
                id="customerName"
                type="text"
                className="form-control"
                placeholder="Enter your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                minLength={2}
                required
              />
            </div>
          )}

          <div className="mb-3">
            <label htmlFor="customerEmail" className="form-label">
              Email Address
            </label>

            <input
              id="customerEmail"
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="customerPassword" className="form-label">
              Password
            </label>

            <input
              id="customerPassword"
              type="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={8}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : authMode === "login"
                ? "Login"
                : "Create Account"}
          </button>
        </form>

        <p className="text-center mt-4 mb-0">
          {authMode === "login"
            ? "Don't have an account?"
            : "Already have an account?"}{" "}

          <button
            type="button"
            className="btn btn-link p-0"
            onClick={() => setAuthMode(
              authMode === "login" ? "register" : "login"
            )}
          >
            {authMode === "login" ? "Register" : "Login"}
          </button>
        </p>
      </div>
    </section>
  );
}

/* =========================================
   MAIN STORE APPLICATION
========================================= */

function StoreApp() {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [token, setToken] = useState(
    () => localStorage.getItem("nova_token") || ""
  );

  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [shippingAddress, setShippingAddress] = useState("");
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [orderId, setOrderId] = useState(null);

  // Restore the logged-in customer.
  useEffect(() => {
    let isMounted = true;

    const loadCurrentUser = async () => {
      if (!token) {
        setUser(null);
        return;
      }

      try {
        const response = await api.get("/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (isMounted) {
          setUser(response.data.user);
        }
      } catch {
        if (isMounted) {
          localStorage.removeItem("nova_token");
          setToken("");
          setUser(null);
        }
      }
    };

    loadCurrentUser();

    return () => {
      isMounted = false;
    };
  }, [token]);

  // Add a product and a selected quantity to the cart.
  const handleAddToCart = (product, quantity = 1) => {
    setCart((previous) => {
      const existingItem = previous.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return previous.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: Math.min(100, item.quantity + quantity),
              }
            : item
        );
      }

      return [...previous, { ...product, quantity }];
    });

    setMessage("Product added to your cart.");
    setErrorMessage("");
  };

  const handleBuyNow = (product, quantity) => {
    handleAddToCart(product, quantity);
    navigate("/cart");
  };

  const handleUpdateQuantity = (id, quantity) => {
    if (quantity < 1 || quantity > 100) return;

    setCart((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id) => {
    setCart((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleContinueShopping = () => {
    navigate("/shop");
  };

  // Login and registration.
  const handleAuthSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setErrorMessage("");
    setMessage("");

    try {
      const endpoint =
        authMode === "register" ? "/auth/register" : "/auth/login";

      const payload =
        authMode === "register"
          ? {
              name: name.trim(),
              email: email.trim(),
              password,
            }
          : {
              email: email.trim(),
              password,
            };

      const response = await api.post(endpoint, payload);

      const receivedToken = response.data.token;
      const receivedUser = response.data.user;

      if (!receivedToken || !receivedUser) {
        throw new Error(
          "Authentication response is missing the token or customer details."
        );
      }

      localStorage.setItem("nova_token", receivedToken);
      setToken(receivedToken);
      setUser(receivedUser);
      setPassword("");

      setMessage(
        authMode === "register"
          ? "Registration successful."
          : "Login successful."
      );

      navigate("/");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setErrorMessage(
          error.response?.data?.message || "Authentication failed."
        );
      } else {
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // Place an order through the existing protected API.
  const handlePlaceOrder = async (event) => {
    event.preventDefault();

    if (!token) {
      setErrorMessage("Please log in before placing your order.");
      navigate("/login");
      return;
    }

    if (cart.length === 0) {
      setErrorMessage("Your cart is empty.");
      return;
    }

    if (shippingAddress.trim().length < 10) {
      setErrorMessage("Please enter a complete shipping address.");
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setMessage("");

    try {
      const response = await api.post(
        "/orders",
        {
          items: cart.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
          })),
          shippingAddress: shippingAddress.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setOrderId(response.data.orderId);
      setMessage(
        response.data.message || "Your order has been placed successfully."
      );

      setCart([]);
      setShippingAddress("");
      setCheckoutOpen(false);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setErrorMessage(
          error.response?.data?.message || "Unable to place your order."
        );
      } else {
        setErrorMessage("Something went wrong while placing your order.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("nova_token");
    setToken("");
    setUser(null);
    setPassword("");
    setMessage("You have been logged out.");
    setErrorMessage("");
    navigate("/");
  };

  const handleCheckout = () => {
    setCheckoutOpen(true);
    setErrorMessage("");
    setMessage("");

    setTimeout(() => {
      document.getElementById("checkout")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  };

  return (
    <>
      <Navbar
        cartCount={cartCount}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        isLoggedIn={Boolean(user)}
        onMyOrders={() => navigate(user ? "/orders" : "/login")}
        onAccountClick={() => {
          setErrorMessage("");
          setMessage("");
        }}
      />

      <main>
        <Routes>
          {/* HOME */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <CategorySection />

                <ProductSection
                  onAddToCart={handleAddToCart}
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                />
              </>
            }
          />

          {/* SHOP */}
          <Route
            path="/shop"
            element={
              <ProductSection
                onAddToCart={handleAddToCart}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
              />
            }
          />

          {/* PRODUCT DETAILS */}
          <Route
            path="/product/:id"
            element={
              <ProductDetailsPage
                onAddToCart={handleAddToCart}
                onBuyNow={handleBuyNow}
              />
            }
          />

          {/* CART AND CHECKOUT */}
          <Route
            path="/cart"
            element={
              <>
                <Cart
                  cartItems={cart}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemoveItem={handleRemoveItem}
                  onContinueShopping={handleContinueShopping}
                  onCheckout={handleCheckout}
                />

                {checkoutOpen && (
                  <section
                    className="container py-5"
                    id="checkout"
                  >
                    <div className="row justify-content-center">
                      <div className="col-lg-7">
                        <div className="card shadow-sm">
                          <div className="card-body p-4">
                            <h2 className="mb-4">Checkout</h2>

                            {user ? (
                              <>
                                <div className="alert alert-success">
                                  Logged in as <strong>{user.name}</strong>
                                  <br />
                                  {user.email}
                                </div>

                                <form onSubmit={handlePlaceOrder}>
                                  <div className="mb-3">
                                    <label
                                      htmlFor="shippingAddress"
                                      className="form-label"
                                    >
                                      Shipping Address
                                    </label>

                                    <textarea
                                      id="shippingAddress"
                                      className="form-control"
                                      rows={4}
                                      placeholder="Enter your full delivery address"
                                      value={shippingAddress}
                                      onChange={(event) =>
                                        setShippingAddress(event.target.value)
                                      }
                                      minLength={10}
                                      required
                                    />
                                  </div>

                                  <div className="d-flex justify-content-between mb-3">
                                    <strong>Order Total</strong>

                                    <strong>
                                      ₹
                                      {cart
                                        .reduce(
                                          (total, item) =>
                                            total +
                                            Number(item.price) * item.quantity,
                                          0
                                        )
                                        .toLocaleString("en-IN")}
                                    </strong>
                                  </div>

                                  <button
                                    type="submit"
                                    className="btn btn-success w-100"
                                    disabled={loading || cart.length === 0}
                                  >
                                    {loading ? "Placing Order..." : "Place Order"}
                                  </button>
                                </form>
                              </>
                            ) : (
                              <div className="alert alert-info">
                                Please log in before placing your order.
                                <Link to="/login" className="d-block mt-2">
                                  Go to Login
                                </Link>
                              </div>
                            )}

                            {errorMessage && (
                              <div className="alert alert-danger mt-3">
                                {errorMessage}
                              </div>
                            )}

                            {message && (
                              <div className="alert alert-info mt-3">
                                {message}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                )}
              </>
            }
          />

          {/* LOGIN AND REGISTER */}
          <Route
            path="/login"
            element={
              <LoginPage
                user={user}
                authMode={authMode}
                setAuthMode={setAuthMode}
                name={name}
                setName={setName}
                email={email}
                setEmail={setEmail}
                password={password}
                setPassword={setPassword}
                loading={loading}
                errorMessage={errorMessage}
                message={message}
                onSubmit={handleAuthSubmit}
                onLogout={handleLogout}
              />
            }
          />

          {/* MY ORDERS */}
          <Route
            path="/orders"
            element={
              user ? (
                <MyOrders token={token} visible={true} />
              ) : (
                <section className="container py-5 text-center">
                  <h3>Please log in to view your orders.</h3>
                  <Link to="/login" className="btn btn-primary mt-3">
                    Login
                  </Link>
                </section>
              )
            }
          />

          {/* NOT FOUND */}
          <Route
            path="*"
            element={
              <section className="container py-5 text-center">
                <h2>Page Not Found</h2>
                <p className="text-muted">
                  The page you are looking for does not exist.
                </p>
                <Link to="/" className="btn btn-primary">
                  Back to Home
                </Link>
              </section>
            }
          />
        </Routes>

        {orderId !== null && (
          <section className="container py-4">
            <div className="alert alert-success">
              <h4>Thank you for your order!</h4>
              <p className="mb-0">
                Your order has been placed successfully.
                Order ID: <strong>#{orderId}</strong>
              </p>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}

/* =========================================
   APP ROUTER
========================================= */

function App() {
  return (
    <BrowserRouter>
      <StoreApp />
    </BrowserRouter>
  );
}

export default App;





