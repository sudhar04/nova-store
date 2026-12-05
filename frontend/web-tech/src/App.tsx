import { useEffect, useState, type FormEvent } from "react";
import axios from "axios";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategorySection from "./components/CategorySection";
import ProductSection from "./components/ProductSection";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import MyOrders from "./components/MyOrders";
import type { Product, CartItem } from "./types";
import api from "./services/api";

interface User {
  id: number;
  name: string;
  email: string;
}

type AuthMode = "login" | "register";

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showOrders, setShowOrders] = useState(false);
  const [token, setToken] = useState(
    () => localStorage.getItem("nova_token") || ""
  );

  const [user, setUser] = useState<User | null>(null);
  const [authMode, setAuthMode] = useState<AuthMode>("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [shippingAddress, setShippingAddress] = useState("");

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [orderId, setOrderId] = useState<number | null>(null);

  // Restore the logged-in customer when the page reloads.
  useEffect(() => {
    const loadCurrentUser = async () => {
      if (!token) return;

      try {
        const response = await api.get("/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(response.data.user);
      } catch {
        localStorage.removeItem("nova_token");
        setToken("");
        setUser(null);
      }
    };

    loadCurrentUser();
  }, [token]);

  // Product cart functions.
  const handleAddToCart = (product: Product) => {
    setCart((previous) => {
      const existingItem = previous.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity < 1 || quantity > 100) return;

    setCart((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id: number) => {
    setCart((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const handleContinueShopping = () => {
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Customer registration and login.
  const handleAuthSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setLoading(true);
    setErrorMessage("");
    setMessage("");

    try {
      const endpoint =
        authMode === "register" ? "/auth/register" : "/auth/login";

      const payload =
        authMode === "register"
          ? { name: name.trim(), email: email.trim(), password }
          : { email: email.trim(), password };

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
          ? "Registration successful. You are now logged in."
          : "Login successful."
      );
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setErrorMessage(
          error.response?.data?.message || "Authentication failed."
        );
      } else if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Place an order through the protected backend endpoint.
  const handlePlaceOrder = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!token) {
      setErrorMessage("Please log in before placing your order.");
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
    } catch (error: unknown) {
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
    setMessage("You have been logged out.");
    setErrorMessage("");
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


  const handleMyOrders = () => {
    if (!token) return;

    setShowOrders(true);

    setTimeout(() => {
      document.getElementById("my-orders")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  };



  const handleAccountClick = () => {
    setCheckoutOpen(true);
    setShowOrders(false);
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
        onMyOrders={handleMyOrders}
        onAccountClick={handleAccountClick}
      />


      <main>
        <Hero />
        <CategorySection />

        <ProductSection
          onAddToCart={handleAddToCart}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        <Cart
          cartItems={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onContinueShopping={handleContinueShopping}
          onCheckout={handleCheckout}
        />

        <MyOrders
          token={token}
          visible={showOrders}
        />

        {/* Checkout section */}
        {checkoutOpen && (
          <section
            className="container py-5"
            id="checkout"
          >
            <div className="row justify-content-center">
              <div className="col-lg-7">
                <div className="card shadow-sm">
                  <div className="card-body p-4">
                    <h2 className="mb-4">
                      {user ? (cart.length > 0 ? "Checkout" : "My Account") : "Customer Account"}
                    </h2>

                    {user ? (
                      <>
                        <div className="alert alert-success">
                          Logged in as <strong>{user.name}</strong>
                          <br />
                          {user.email}
                        </div>

                        {cart.length > 0 ? (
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
                            disabled={loading}
                          >
                            {loading ? "Placing Order..." : "Place Order"}
                          </button>
                          </form>
                          ) : (
                            <div className="alert alert-info">
                              <h5>Welcome, {user.name}!</h5>
                              <p className="mb-0">
                                You are logged in as {user.email}.
                                Add products to your cart to place an order.
                              </p>
                            </div>
                          )}

                        <button
                          type="button"
                          className="btn btn-outline-secondary w-100 mt-3"
                          onClick={handleLogout}
                        >
                          Logout
                        </button>
                      </>
                    ) : (
                      <>
                        <h5 className="mb-3">
                          {authMode === "login"
                            ? "Customer Login"
                            : "Create Customer Account"}
                        </h5>

                        <form onSubmit={handleAuthSubmit}>
                          {authMode === "register" && (
                            <div className="mb-3">
                              <label
                                htmlFor="customerName"
                                className="form-label"
                              >
                                Full Name
                              </label>

                              <input
                                id="customerName"
                                type="text"
                                className="form-control"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(event) =>
                                  setName(event.target.value)
                                }
                                required
                                minLength={2}
                              />
                            </div>
                          )}

                          <div className="mb-3">
                            <label
                              htmlFor="customerEmail"
                              className="form-label"
                            >
                              Email Address
                            </label>

                            <input
                              id="customerEmail"
                              type="email"
                              className="form-control"
                              placeholder="Enter your email"
                              value={email}
                              onChange={(event) =>
                                setEmail(event.target.value)
                              }
                              required
                            />
                          </div>

                          <div className="mb-3">
                            <label
                              htmlFor="customerPassword"
                              className="form-label"
                            >
                              Password
                            </label>

                            <input
                              id="customerPassword"
                              type="password"
                              className="form-control"
                              placeholder="Enter your password"
                              value={password}
                              onChange={(event) =>
                                setPassword(event.target.value)
                              }
                              required
                              minLength={8}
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
                                : "Register"}
                          </button>
                        </form>

                        <p className="text-center mt-3 mb-0">
                          {authMode === "login"
                            ? "Don't have an account?"
                            : "Already have an account?"}{" "}
                          <button
                            type="button"
                            className="btn btn-link p-0"
                            onClick={() => {
                              setAuthMode(
                                authMode === "login" ? "register" : "login"
                              );
                              setErrorMessage("");
                              setMessage("");
                            }}
                          >
                            {authMode === "login"
                              ? "Register"
                              : "Login"}
                          </button>
                        </p>
                      </>
                    )}

                    {errorMessage && (
                      <div className="alert alert-danger mt-3 mb-0">
                        {errorMessage}
                      </div>
                    )}

                    {message && (
                      <div className="alert alert-info mt-3 mb-0">
                        {message}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Order confirmation */}
        {orderId !== null && (
          <section className="container pb-5">
            <div className="alert alert-success">
              <h4>Thank you for your order!</h4>
              <p className="mb-0">
                Your order has been placed successfully.
                Order ID: <strong>#{orderId}</strong>
              </p>
            </div>
          </section>
        )}

        {message && !checkoutOpen && orderId === null && (
          <div className="container">
            <div className="alert alert-info">{message}</div>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}

export default App;



