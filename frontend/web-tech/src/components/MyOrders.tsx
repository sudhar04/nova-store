import { useEffect, useState } from "react";
import axios from "axios";
import api from "../services/api";

interface OrderItem {
  id: number;
  product_id: number;
  product_name: string;
  price: string | number;
  quantity: number;
}

interface Order {
  id: number;
  total_amount: string | number;
  status: string;
  shipping_address: string;
  created_at: string;
  items: OrderItem[];
}

interface MyOrdersProps {
  token: string;
  visible: boolean;
}

const MyOrders = ({ token, visible }: MyOrdersProps) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!visible || !token) return;

    const fetchOrders = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await api.get("/orders/my-orders", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setOrders(response.data.orders || []);
      } catch (err: unknown) {
        if (axios.isAxiosError(err)) {
          setError(
            err.response?.data?.message ||
              "Unable to load your orders."
          );
        } else {
          setError("Something went wrong while loading orders.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token, visible]);

  const formatPrice = (price: number | string) =>
    `₹${Number(price).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  const formatDate = (date: string) =>
    new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  if (!visible) return null;

  return (
    <section className="container py-5" id="my-orders">
      <h2 className="mb-4">My Orders</h2>

      {loading && (
        <div className="text-center py-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted mt-2">Loading your orders...</p>
        </div>
      )}

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {!loading && !error && orders.length === 0 && (
        <div className="card shadow-sm">
          <div className="card-body text-center py-5">
            <h5>No orders yet</h5>
            <p className="text-muted mb-0">
              Your orders will appear here after you complete checkout.
            </p>
          </div>
        </div>
      )}

      {!loading && !error && orders.length > 0 && (
        <div className="row g-4">
          {orders.map((order) => (
            <div className="col-12" key={order.id}>
              <div className="card shadow-sm">
                <div className="card-body">
                  <div className="d-flex flex-wrap justify-content-between gap-3 mb-3">
                    <div>
                      <h5 className="mb-1">
                        Order #{order.id}
                      </h5>
                      <small className="text-muted">
                        {formatDate(order.created_at)}
                      </small>
                    </div>

                    <div className="text-md-end">
                      <span className="badge bg-warning text-dark text-capitalize">
                        {order.status}
                      </span>
                      <h5 className="mt-2 mb-0">
                        {formatPrice(order.total_amount)}
                      </h5>
                    </div>
                  </div>

                  <hr />

                  <h6 className="mb-3">Order Items</h6>

                  <div className="table-responsive">
                    <table className="table align-middle">
                      <thead>
                        <tr>
                          <th>Product</th>
                          <th>Price</th>
                          <th>Quantity</th>
                          <th className="text-end">Subtotal</th>
                        </tr>
                      </thead>

                      <tbody>
                        {order.items.map((item) => (
                          <tr key={item.id}>
                            <td>{item.product_name}</td>
                            <td>{formatPrice(item.price)}</td>
                            <td>{item.quantity}</td>
                            <td className="text-end">
                              {formatPrice(
                                Number(item.price) * item.quantity
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-3">
                    <strong>Shipping Address</strong>
                    <p className="text-muted mb-0">
                      {order.shipping_address}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default MyOrders;
