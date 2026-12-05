import type { CartItem } from "../types";
import {
  FaTrash,
  FaPlus,
  FaMinus,
  FaShoppingBag,
} from "react-icons/fa";

interface CartProps {
  cartItems: CartItem[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveItem: (id: number) => void;
  onContinueShopping: () => void;
  onCheckout: () => void;
}

const Cart = ({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onContinueShopping,
  onCheckout,
}: CartProps) => {
  const subtotal = cartItems.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const formatPrice = (price: number) =>
    `₹${price.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  if (cartItems.length === 0) {
    return (
      <section
        className="container py-5 text-center"
        id="cart"
      >
        <FaShoppingBag size={55} className="text-muted mb-3" />
        <h2>Your Cart Is Empty</h2>
        <p className="text-muted">
          Looks like you haven't added anything to your cart yet.
        </p>

        <button
          type="button"
          className="btn btn-primary mt-3"
          onClick={onContinueShopping}
        >
          Continue Shopping
        </button>
      </section>
    );
  }

  return (
    <section className="container py-5" id="cart">
      <h2 className="mb-4">Shopping Cart</h2>

      <div className="row g-4">
        <div className="col-lg-8">
          {cartItems.map((item) => (
            <div className="card mb-3 shadow-sm" key={item.id}>
              <div className="card-body">
                <div className="row align-items-center g-3">
                  <div className="col-4 col-md-3">
                    <img
                      src={item.image || "/placeholder.png"}
                      alt={item.name}
                      className="img-fluid rounded"
                      style={{
                        width: "100%",
                        height: "120px",
                        objectFit: "contain",
                      }}
                    />
                  </div>

                  <div className="col-8 col-md-5">
                    <small className="text-muted">
                      {item.category}
                    </small>

                    <h5 className="mb-1">{item.name}</h5>

                    <p className="fw-bold mb-2">
                      {formatPrice(Number(item.price))}
                    </p>

                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => onRemoveItem(item.id)}
                    >
                      <FaTrash className="me-1" />
                      Remove
                    </button>
                  </div>

                  <div className="col-7 col-md-2">
                    <div className="d-flex align-items-center gap-2">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary"
                        disabled={item.quantity <= 1}
                        onClick={() =>
                          onUpdateQuantity(item.id, item.quantity - 1)
                        }
                        aria-label={`Decrease ${item.name} quantity`}
                      >
                        <FaMinus />
                      </button>

                      <span className="fw-bold">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() =>
                          onUpdateQuantity(item.id, item.quantity + 1)
                        }
                        aria-label={`Increase ${item.name} quantity`}
                      >
                        <FaPlus />
                      </button>
                    </div>
                  </div>

                  <div className="col-5 col-md-2 text-end">
                    <strong>
                      {formatPrice(
                        Number(item.price) * item.quantity
                      )}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={onContinueShopping}
          >
            Continue Shopping
          </button>
        </div>

        <div className="col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h4 className="mb-4">Order Summary</h4>

              <div className="d-flex justify-content-between mb-3">
                <span>Items ({totalItems})</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span>Delivery</span>
                <span className="text-success">Free</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between mb-3">
                <strong>Total</strong>
                <strong>{formatPrice(subtotal)}</strong>
              </div>

              <button
                type="button"
                className="btn btn-primary w-100"
                onClick={onCheckout}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;

