import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import "../styles/Restaurants.css"

function Restaurants() {
  const [restaurants, setRestaurants] = useState([])
  const [ratings, setRatings] = useState({})
  const navigate = useNavigate()

  const fetchRating = async (restaurantId) => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:8000/ratings/restaurant/${restaurantId}`
      )
      return res.data.average_rating
    } catch {
      return null
    }
  }

  const loadRatings = async (list) => {
    const map = {}
    for (let r of list) {
      map[r.id] = await fetchRating(r.id)
    }
    setRatings(map)
  }

  useEffect(() => {
    const fetchRestaurants = async () => {
      const token = localStorage.getItem("access_token")
      const res = await axios.get(
        "http://127.0.0.1:8000/restaurants",
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setRestaurants(res.data)
      loadRatings(res.data)
    }

    fetchRestaurants()
  }, [])

  return (
    <div className="restaurants-bg">
      <motion.h1
        className="page-title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        🍽 Restaurants Near You
      </motion.h1>

      <div className="restaurant-grid">
        {restaurants.map((r) => (
          <motion.div
            key={r.id}
            className="restaurant-card"
            whileHover={{ scale: 1.05 }}
          >
            <div className="restaurant-img">🏪</div>

            <div style={{ display: "flex", justifyContent: "center", gap: 8 }}>
              <h3>{r.name}</h3>
              {ratings[r.id] && (
                <span
                  style={{
                    background: "#16a34a",
                    padding: "2px 8px",
                    borderRadius: 6,
                    fontSize: 14,
                    fontWeight: "bold",
                  }}
                >
                  ⭐ {ratings[r.id]}
                </span>
              )}
            </div>

            <p>{r.address}</p>

            <button
              className="view-menu-btn"
              onClick={() => navigate(`/menu/${r.id}`)}
            >
              View Menu
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Restaurants
