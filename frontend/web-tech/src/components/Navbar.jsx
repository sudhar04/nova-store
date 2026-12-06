import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaSearch,
  FaShoppingCart,
  FaUser,
  FaBars,
  FaStore,
  FaClipboardList,
  FaTimes,
} from "react-icons/fa";

const Navbar = ({
  cartCount = 0,
  searchTerm = "",
  onSearchChange,
  isLoggedIn,
  onMyOrders,
  onAccountClick,
}) => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleSearch = (event) => {
    event.preventDefault();
    navigate("/shop");
    closeMenu();
  };

  const navigateToCollection = (collection) => {
    navigate(`/shop?collection=${collection}`);
    closeMenu();
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white sticky-top shadow-sm nova-navbar">
      <div className="container py-2">
        <Link
          className="navbar-brand fw-bold text-primary fs-3"
          to="/"
          onClick={closeMenu}
        >
          <FaStore className="me-2" />
          NOVA STORE
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-controls="mainNavbar"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div
          className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}
          id="mainNavbar"
        >
          <form
            className="search-box mx-lg-4 my-3 my-lg-0 flex-grow-1"
            onSubmit={handleSearch}
          >
            <input
              type="search"
              className="form-control"
              placeholder="Search for products, brands and more..."
              value={searchTerm}
              onChange={(event) =>
                onSearchChange?.(event.target.value)
              }
              aria-label="Search products"
            />

            <button
              className="btn btn-primary"
              type="submit"
              aria-label="Search"
            >
              <FaSearch />
            </button>
          </form>

          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/" onClick={closeMenu}>
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/shop" onClick={closeMenu}>
                Shop
              </Link>
            </li>

            

            {isLoggedIn && (
              <li className="nav-item">
                <button
                  type="button"
                  className="nav-link fw-semibold"
                  onClick={() => {
                    onMyOrders?.();
                    closeMenu();
                  }}
                >
                  <FaClipboardList className="me-2" />
                  My Orders
                </button>
              </li>
            )}

            <li className="nav-item">
              <Link
                className="nav-link fw-semibold"
                to="/login"
                onClick={() => {
                  onAccountClick?.();
                  closeMenu();
                }}
              >
                <FaUser className="me-2" />
                {isLoggedIn ? "Account" : "Login"}
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link cart-link"
                to="/cart"
                onClick={closeMenu}
                aria-label={`Shopping cart with ${cartCount} items`}
              >
                <FaShoppingCart size={22} />
                <span className="cart-badge">{cartCount}</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;



