import { useEffect, useState } from "react"
import axios from "axios"
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts"

export default function OwnerAnalytics() {
  const [avgTime, setAvgTime] = useState(0)
  const [peak, setPeak] = useState([])
  const [best, setBest] = useState([])

  const token = localStorage.getItem("access_token")

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = async () => {
    const headers = { Authorization: `Bearer ${token}` }

    const avgRes = await axios.get(
      "http://127.0.0.1:8000/analytics/avg-delivery-time",
      { headers }
    )

    const peakRes = await axios.get(
      "http://127.0.0.1:8000/analytics/peak-order-time",
      { headers }
    )

    const bestRes = await axios.get(
      "http://127.0.0.1:8000/analytics/best-restaurants",
      { headers }
    )

    setAvgTime(avgRes.data.avg_minutes)
    setPeak(peakRes.data)
    setBest(bestRes.data)
  }

  return (
    <div className="container">
      <h1>📊 Analytics Dashboard</h1>

      {/* ================= SUMMARY CARDS ================= */}
      <div className="analytics-grid">
        <div className="card">
          <h3>🚴 Avg Delivery Time</h3>
          <p>{avgTime} mins</p>
        </div>

        <div className="card">
          <h3>🔥 Peak Order Hour</h3>
          <p>{peak[0]?.hour}:00</p>
        </div>
      </div>

      {/* ================= BAR CHART ================= */}
      <h2>🏆 Best Restaurants</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={best}>
          <XAxis dataKey="restaurant_name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="total_orders" fill="#f97316" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
