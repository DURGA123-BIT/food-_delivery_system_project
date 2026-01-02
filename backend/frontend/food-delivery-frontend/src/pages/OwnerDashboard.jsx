import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import LogoutButton from "../components/LogoutButton"

export default function OwnerDashboard() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("access_token")

      if (!token) {
        navigate("/")
        return
      }

      const res = await axios.get(
        "http://127.0.0.1:8000/orders/restaurant",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      setOrders(res.data)
    } catch (error) {
      console.error("Fetch orders error:", error)
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (orderId) => {
    try {
      const token = localStorage.getItem("access_token")

      await axios.put(
        `http://127.0.0.1:8000/orders/${orderId}/status?status=DELIVERED`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      fetchOrders()
    } catch (error) {
      console.error("Update status error:", error)
    }
  }

  return (
    <div style={{ padding: 40, position: "relative" }}>
      {/* 🔐 LOGOUT BUTTON */}
      <div style={{ position: "absolute", top: 20, right: 20 }}>
        <LogoutButton />
      </div>

      <h1 style={{ marginBottom: 20 }}>📦 Owner Dashboard</h1>

      {/* ACTION BUTTONS */}
      <div style={{ display: "flex", gap: 16, marginBottom: 30 }}>
        <button onClick={() => navigate("/owner/orders")} style={btn("#16a34a")}>
          📦 Manage Orders
        </button>

        <button onClick={() => navigate("/owner/menu")} style={btn("#2563eb")}>
          📋 Manage Menu
        </button>

        <button
          onClick={() => navigate("/owner/analytics")}
          style={btn("#f59e0b")}
        >
          📊 View Analytics
        </button>
      </div>

      {/* ORDERS */}
      {loading && <p>Loading orders...</p>}
      {!loading && orders.length === 0 && <p>No orders yet</p>}

      {orders.map((o) => (
        <div
          key={o.order_id}
          style={{
            background: "#fff",
            padding: 20,
            marginBottom: 15,
            borderRadius: 12,
            boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
          }}
        >
          <h3>Order #{o.order_id}</h3>
          <p>Status: <b>{o.status}</b></p>

          {o.status !== "DELIVERED" && (
            <button
              onClick={() => updateStatus(o.order_id)}
              style={btn("#7c3aed")}
            >
              ✅ Mark Delivered
            </button>
          )}
        </div>
      ))}
    </div>
  )
}

const btn = (bg) => ({
  padding: "12px 20px",
  background: bg,
  color: "white",
  border: "none",
  borderRadius: 10,
  cursor: "pointer",
  fontWeight: "bold",
})
