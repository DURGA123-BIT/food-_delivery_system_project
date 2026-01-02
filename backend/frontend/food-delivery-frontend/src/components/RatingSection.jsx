import { useState } from "react"
import axios from "axios"

export default function RatingSection({ restaurantId, orderId }) {
  const [rating, setRating] = useState(0)
  const [feedback, setFeedback] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const token = localStorage.getItem("access_token")

  const submitRating = async () => {
    // 🔍 FINAL SAFETY CHECK (prevents 422)
    if (!orderId || !restaurantId || rating === 0) {
      alert("Rating data missing. Please try again.")
      return
    }

    try {
      setLoading(true)

      await axios.post(
        "http://127.0.0.1:8000/ratings/",
        {
          order_id: Number(orderId),              // ✅ required by backend
          restaurant_id: Number(restaurantId),    // ✅ required
          rating: Number(rating),                 // ✅ 1–5
          feedback: feedback.trim() || "Good",    // ✅ non-empty string
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )

      setSubmitted(true)
    } catch (err) {
      console.error("Rating error:", err.response?.data)
      alert(err.response?.data?.detail || "Failed to submit rating")
    } finally {
      setLoading(false)
    }
  }

  // ✅ AFTER SUBMIT
  if (submitted) {
    return (
      <p style={{ color: "#22c55e", marginTop: 10, fontWeight: "bold" }}>
        ⭐ Thanks for rating!
      </p>
    )
  }

  return (
    <div style={{ marginTop: 12 }}>
      <p style={{ marginBottom: 6 }}>Rate this restaurant:</p>

      {/* ⭐ STAR SELECTOR */}
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => setRating(star)}
          style={{
            cursor: "pointer",
            fontSize: 26,
            marginRight: 4,
            color: star <= rating ? "#facc15" : "#d1d5db",
          }}
        >
          ★
        </span>
      ))}

      {/* ✍️ FEEDBACK */}
      <textarea
        placeholder="Write feedback (optional)"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        style={{
          marginTop: 8,
          width: "100%",
          padding: 8,
          borderRadius: 6,
          border: "1px solid #e5e7eb",
        }}
      />

      {/* 🚀 SUBMIT */}
      <button
        disabled={rating === 0 || loading}
        onClick={submitRating}
        style={{
          marginTop: 10,
          padding: "8px 16px",
          background:
            rating === 0 || loading ? "#9ca3af" : "#f59e0b",
          color: "white",
          border: "none",
          borderRadius: 6,
          cursor:
            rating === 0 || loading ? "not-allowed" : "pointer",
          fontWeight: "bold",
        }}
      >
        {loading ? "Submitting..." : "Submit Rating"}
      </button>
    </div>
  )
}
