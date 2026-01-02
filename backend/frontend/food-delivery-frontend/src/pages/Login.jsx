import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import axios from "axios"
import "../styles/Login.css"

function Login() {
  const [isRegister, setIsRegister] = useState(false)

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("USER")

  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setSuccess("")
    setLoading(true)

    try {
      if (isRegister) {
        // ================= REGISTER =================
        await axios.post("http://127.0.0.1:8000/register", {
          email,
          password,
          role,
        })

        setSuccess("Registration successful 🎉 Please login")
        setIsRegister(false)
      } else {
        // ================= LOGIN =================

        // 🔴 VERY IMPORTANT: CLEAR OLD DATA
        localStorage.clear()

        const formData = new URLSearchParams()
        formData.append("username", email)
        formData.append("password", password)

        const response = await axios.post(
          "http://127.0.0.1:8000/login",
          formData,
          {
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
          }
        )

        // 🔐 SAVE TOKEN + ROLE (FOR PROTECTED ROUTES)
        localStorage.setItem("access_token", response.data.access_token)
        localStorage.setItem(
          "user_role",
          response.data.role.toUpperCase()
        )
        localStorage.setItem("user_email", response.data.email)

        // 🧪 DEBUG (KEEP FOR NOW)
        console.log("Saved token:", localStorage.getItem("access_token"))
        console.log("Saved role:", localStorage.getItem("user_role"))

        // ✅ REDIRECT BASED ON STORED ROLE
        const savedRole = localStorage.getItem("user_role")

        if (savedRole === "OWNER") {
          window.location.href = "/owner"
        } else {
          window.location.href = "/dashboard"
        }
      }

      setEmail("")
      setPassword("")
    } catch (err) {
      setError("Invalid credentials or user already exists")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-bg">
      <AnimatePresence mode="wait">
        <motion.form
          key={isRegister ? "register" : "login"}
          className="login-card"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.4 }}
        >
          <h1>{isRegister ? "Create Account ✨" : "Welcome Back 👋"}</h1>

          <p>
            {isRegister
              ? "Join Food Delivery System"
              : "Login to Food Delivery System"}
          </p>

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

          {isRegister && (
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="role-select"
            >
              <option value="USER">User</option>
              <option value="OWNER">Restaurant Owner</option>
            </select>
          )}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={loading}
          >
            {loading ? "Please wait..." : isRegister ? "Register" : "Login"}
          </motion.button>

          <div className="switch-text">
            {isRegister ? (
              <span>
                Already have an account?{" "}
                <b onClick={() => setIsRegister(false)}>Login</b>
              </span>
            ) : (
              <span>
                Don’t have an account?{" "}
                <b onClick={() => setIsRegister(true)}>Register</b>
              </span>
            )}
          </div>
        </motion.form>
      </AnimatePresence>
    </div>
  )
}

export default Login
