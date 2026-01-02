import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

export default function OwnerMenu() {
  const navigate = useNavigate()

  const [menu, setMenu] = useState([])
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [restaurantId, setRestaurantId] = useState("")

  const token = localStorage.getItem("access_token")

  useEffect(() => {
    fetchMenu()
  }, [])

  // ================= FETCH OWNER MENU =================
  const fetchMenu = async () => {
    try {
      if (!token) {
        alert("Unauthorized. Please login again.")
        navigate("/")
        return
      }

      // ✅ Owner-specific menu endpoint
      const res = await axios.get(
        "http://127.0.0.1:8000/menus/owner/my",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      setMenu(res.data)

      // Auto-fill restaurant_id from first menu item (if exists)
      if (res.data.length > 0) {
        setRestaurantId(res.data[0].restaurant_id)
      }
    } catch (error) {
      console.error("Fetch menu error:", error)
      alert("Failed to load menu")
    }
  }

  // ================= ADD MENU ITEM =================
  const addMenuItem = async () => {
    if (!name || !price || !restaurantId) {
      alert("Fill all fields")
      return
    }

    try {
      await axios.post(
        "http://127.0.0.1:8000/menus/",
        {
          name,
          price,
          restaurant_id: restaurantId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      setName("")
      setPrice("")
      fetchMenu()
    } catch (error) {
      console.error("Add menu error:", error)
      alert("Failed to add menu item")
    }
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>📋 Manage Menu</h1>

      {/* ================= ADD MENU ================= */}
      <div style={card}>
        <h3>Add New Menu Item</h3>

        <input
          placeholder="Food name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

        <input
          placeholder="Price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <br /><br />

        <input
          placeholder="Restaurant ID"
          value={restaurantId}
          onChange={(e) => setRestaurantId(e.target.value)}
          disabled={menu.length > 0} // prevent changing accidentally
        />
        <br /><br />

        <button onClick={addMenuItem} style={btn}>
          ➕ Add Menu Item
        </button>
      </div>

      {/* ================= MENU LIST ================= */}
      <h2>🍽 Your Menu</h2>

      {menu.length === 0 && <p>No menu items yet</p>}

      {menu.map((item) => (
        <div key={item.id} style={card}>
          <b>{item.name}</b> — ₹{item.price}
        </div>
      ))}
    </div>
  )
}

/* ================= STYLES ================= */
const card = {
  background: "#fff",
  padding: 20,
  marginBottom: 15,
  borderRadius: 10,
  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
}

const btn = {
  padding: "10px 18px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
}
