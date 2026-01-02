import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import axios from "axios"
import "../styles/Menu.css"

// ✅ CART HOOK
import { useCart } from "../context/CartContext"

function Menu() {
  const { id } = useParams()          // restaurantId from route
  const navigate = useNavigate()
  const [menu, setMenu] = useState([])

  const { addToCart } = useCart()

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const token = localStorage.getItem("access_token")

        const res = await axios.get(
          `http://127.0.0.1:8000/menus/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        setMenu(res.data)
      } catch (error) {
        console.error("Failed to fetch menu", error)
        setMenu([])
      }
    }

    fetchMenu()
  }, [id])

  return (
    <div className="menu-bg">
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <motion.h1
          className="menu-title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          🍽️ Menu
        </motion.h1>

        <button
          className="go-cart-btn"
          onClick={() => navigate("/cart")}
        >
          🛒 Go to Cart
        </button>
      </div>

      <div className="menu-grid">
        {menu.length === 0 ? (
          <p style={{ textAlign: "center", fontSize: "18px" }}>
            🚫 No menu available for this restaurant
          </p>
        ) : (
          menu.map((item) => (
            <motion.div
              key={item.id}
              className="menu-card"
              whileHover={{ scale: 1.05 }}
            >
              <div className="food-icon">🍕</div>
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>

              {/* ✅ CLEAN & PERMANENT ADD TO CART */}
              <button
                className="add-btn"
                onClick={() => {
                  addToCart({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    restaurant_id: Number(id)   // 🔥 GUARANTEED
                  })
                  alert("✅ Added to cart")
                }}
              >
                Add to Cart
              </button>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}

export default Menu
