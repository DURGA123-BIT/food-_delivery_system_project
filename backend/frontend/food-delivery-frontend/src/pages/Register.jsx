import { useState } from "react"
import { motion } from "framer-motion"
import axios from "axios"
import "../styles/Login.css"   // reuse same styling

function Register() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("USER")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [loading, setLoading] = useState(false)

  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess("")

    try {
      await axios.post("http://127.0.0.1:8000/register", {
        email,
        password,
        role
      })

      setSuccess("Registration successful 🎉 Please login")
      setEmail("")
      setPassword("")
    } catch (err) {
      setError("User already exists or invalid data")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-bg">
      <motion.form
        className="login-card"
        onSubmit={handleRegister}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>Create Account ✨</h1>
        <p>Join Food Delivery System</p>

        {error && <span className="error">{error}</span>}
        {success && <span style={{ color: "#b2ffb2" }}>{success}</span>}

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "10px",
            marginBottom: "15px",
            border: "none",
            outline: "none"
          }}
        >
          <option value="USER">User</option>
          <option value="OWNER">Restaurant Owner</option>
        </select>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={loading}
        >
          {loading ? "Creating account..." : "Register"}
        </motion.button>
      </motion.form>
    </div>
  )
}

export default Register
