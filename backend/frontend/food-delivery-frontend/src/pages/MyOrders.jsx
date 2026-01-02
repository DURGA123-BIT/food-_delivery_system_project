import { useEffect, useState } from "react"
import axios from "axios"
import { motion } from "framer-motion"
import "../styles/MyOrders.css"

export default function MyOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  // ⭐ Rating
  const [rating, setRating] = useState(5)
  const [feedback, setFeedback] = useState("")
  const [selectedOrder, setSelectedOrder] = useState(null)

  const token = localStorage.getItem("access_token")

  // ================= FETCH ORDERS =================
  const fetchOrders = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/orders/my",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      setOrders(res.data)
    } catch (err) {
      console.error("Fetch orders error:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOrders()
    const interval = setInterval(fetchOrders, 5000)
    return () => clearInterval(interval)
  }, [])

  // ================= SUBMIT RATING =================
  const submitRating = async () => {
    if (!selectedOrder) return

    try {
      await axios.post(
        "http://127.0.0.1:8000/ratings/",
        {
          order_id: selectedOrder.order_id,         // ✅ FIX
          restaurant_id: selectedOrder.restaurant_id, // ✅ FIX
          rating: Number(rating),
          feedback: feedback || "Good",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )

      alert("⭐ Rating submitted successfully!")
      setSelectedOrder(null)
      setRating(5)
      setFeedback("")
      fetchOrders()
    } catch (err) {
      console.error("Rating error:", err.response?.data)
      alert(err.response?.data?.detail || "Failed to submit rating")
    }
  }

  return (
    <div className="orders-container">
      <h1>📦 My Orders</h1>

      {loading && <p>Loading orders...</p>}
      {!loading && orders.length === 0 && <p>No orders yet</p>}

      {orders.map((order) => (
        <motion.div
          key={order.order_id}   // ✅ FIXED KEY
          className={`order-card ${order.status}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h3>Order #{order.order_id}</h3>
            <p>🍽 {order.restaurant_name}</p>
          </div>

          <div style={{ textAlign: "right" }}>
            <span className={`status ${order.status}`}>
              {order.status}
            </span>

            {order.status === "DELIVERED" && (
              <button
                className="rate-btn"
                onClick={() => setSelectedOrder(order)}
              >
                ⭐ Rate Order
              </button>
            )}
          </div>
        </motion.div>
      ))}

      {/* ================= RATING MODAL ================= */}
      {selectedOrder && (
        <div className="modal">
          <div className="modal-content">
            <h3>⭐ Rate Your Order</h3>

            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
            >
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {r} ⭐
                </option>
              ))}
            </select>

            <textarea
              placeholder="Write feedback"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            />

            <div style={{ display: "flex", gap: 10 }}>
              <button className="submit-btn" onClick={submitRating}>
                Submit
              </button>
              <button
                className="cancel-btn"
                onClick={() => setSelectedOrder(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
