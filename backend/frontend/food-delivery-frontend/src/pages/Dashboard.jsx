import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import LogoutButton from "../components/LogoutButton"
import "../styles/Dashboard.css"

function Dashboard() {
  const role = localStorage.getItem("user_role") // ✅ FIXED
  const navigate = useNavigate()

  const userActions = [
    {
      icon: "🍔",
      title: "Browse Restaurants",
      desc: "Explore nearby restaurants and cuisines",
      route: "/restaurants",
    },
    {
      icon: "🛒",
      title: "Place Orders",
      desc: "Add items to cart and place orders",
      route: "/restaurants",
    },
    {
      icon: "📦",
      title: "Track My Orders",
      desc: "View your order history & status",
      route: "/my-orders",
    },
  ]

  return (
    <div className="dashboard-bg">
      {/* 🔐 LOGOUT BUTTON */}
      <div style={{ position: "absolute", top: 20, right: 20 }}>
        <LogoutButton />
      </div>

      <motion.div
        className="dashboard-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="dashboard-header">
          <h1>Dashboard</h1>
          <span className="role-badge">{role}</span>
        </div>

        <div className="actions-grid">
          {userActions.map((action) => (
            <motion.div
              key={action.title}
              className="action-card"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(action.route)}
              style={{ cursor: "pointer" }}
            >
              <div className="action-icon">{action.icon}</div>
              <div className="action-title">{action.title}</div>
              <div className="action-desc">{action.desc}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default Dashboard
