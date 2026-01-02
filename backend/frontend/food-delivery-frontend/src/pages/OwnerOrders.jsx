import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/OwnerOrders.css";

export default function OwnerOrders() {
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("access_token");

  const fetchOrders = async () => {
    const res = await axios.get(
      "http://127.0.0.1:8000/orders/restaurant",
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    setOrders(res.data);
  };

  const updateStatus = async (orderId) => {
    await axios.put(
      `http://127.0.0.1:8000/orders/${orderId}/status?status=DELIVERED`,
      {},
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    fetchOrders();
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="owner-orders">
      <h2>📦 Incoming Orders</h2>

      {orders.length === 0 && <p>No orders yet</p>}

      {orders.map(o => (
        <div key={o.order_id} className="order-card">
          <h3>Order #{o.order_id}</h3>
          <p>User ID: {o.user_id}</p>
          <p>Status: <b>{o.status}</b></p>

          {o.status !== "DELIVERED" && (
            <button onClick={() => updateStatus(o.order_id)}>
              ✅ Mark Delivered
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
