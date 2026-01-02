import { useNavigate } from "react-router-dom"

function LogoutButton() {
  const navigate = useNavigate()

  const logout = () => {
    localStorage.clear()
    navigate("/")
  }

  return (
    <button
      onClick={logout}
      style={{
        padding: "8px 16px",
        background: "#ef4444",
        color: "white",
        border: "none",
        borderRadius: 8,
        cursor: "pointer",
        fontWeight: "bold",
      }}
    >
      Logout
    </button>
  )
}

export default LogoutButton   // ✅ MUST BE DEFAULT
