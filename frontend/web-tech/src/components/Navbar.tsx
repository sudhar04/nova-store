import {
  FaSearch,
  FaShoppingCart,
  FaUser,
  FaBars,
  FaStore,
  FaClipboardList,
} from "react-icons/fa";

interface NavbarProps {
  cartCount: number;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  isLoggedIn: boolean;
  onMyOrders: () => void;
  onAccountClick: () => void;
}

const Navbar = ({
  cartCount,
  searchTerm,
  onSearchChange,
  isLoggedIn,
  onMyOrders,
  onAccountClick,
}: NavbarProps) => {
  return (
    <nav className="navbar navbar-expand-lg bg-white sticky-top shadow-sm">
      <div className="container py-2">
        <a className="navbar-brand fw-bold text-primary fs-3" href="#">
          <span className="me-2">
            <FaStore />
          </span>
          NOVA STORE
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <FaBars />
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <form
            className="search-box mx-lg-4 my-3 my-lg-0 flex-grow-1"
            onSubmit={(event) => {
              event.preventDefault();
              document.getElementById("products")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            <input
              type="search"
              className="form-control"
              placeholder="Search for products, brands and more..."
              value={searchTerm}
              onChange={(event) => onSearchChange(event.target.value)}
              aria-label="Search products"
            />

            <button className="btn btn-primary" type="submit">
              <FaSearch />
            </button>
          </form>

          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
            {isLoggedIn && (
              <li className="nav-item">
                <button
                  type="button"
                  className="nav-link fw-semibold"
                  onClick={onMyOrders}
                >
                  <FaClipboardList className="me-2" />
                  My Orders
                </button>
              </li>
            )}

            <li className="nav-item">
              <button
                type="button"
                className="nav-link fw-semibold"
                onClick={onAccountClick}
              >
                <FaUser className="me-2" />
                {isLoggedIn ? "Account" : "Login"}
              </button>
            </li>

            <li className="nav-item">
              <a
                className="nav-link cart-link"
                href="#cart"
                aria-label={`Shopping cart with ${cartCount} items`}
              >
                <FaShoppingCart size={22} />
                <span className="cart-badge">{cartCount}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

