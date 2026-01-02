import { Routes, Route } from "react-router-dom"

import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Restaurants from "./pages/Restaurants"
import Menu from "./pages/Menu"
import Cart from "./pages/Cart"
import MyOrders from "./pages/MyOrders"
import Payment from "./pages/Payment"

import OwnerDashboard from "./pages/OwnerDashboard"
import OwnerOrders from "./pages/OwnerOrders"
import OwnerMenu from "./pages/OwnerMenu"
import OwnerAnalytics from "./pages/OwnerAnalytics"

import NotFound from "./pages/NotFound"          // ✅ NEW
import ProtectedRoute from "./components/ProtectedRoute"

function App() {
  return (
    <Routes>
      {/* ================= PUBLIC ================= */}
      <Route path="/" element={<Login />} />

      {/* ================= USER ROUTES ================= */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/restaurants"
        element={
          <ProtectedRoute>
            <Restaurants />
          </ProtectedRoute>
        }
      />

      <Route
        path="/menu/:id"
        element={
          <ProtectedRoute>
            <Menu />
          </ProtectedRoute>
        }
      />

      <Route
        path="/cart"
        element={
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-orders"
        element={
          <ProtectedRoute>
            <MyOrders />
          </ProtectedRoute>
        }
      />

      {/* ================= PAYMENT ================= */}
      <Route
        path="/payment"
        element={
          <ProtectedRoute>
            <Payment />
          </ProtectedRoute>
        }
      />

      {/* ================= OWNER ROUTES ================= */}
      <Route
        path="/owner"
        element={
          <ProtectedRoute role="OWNER">
            <OwnerDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/owner/orders"
        element={
          <ProtectedRoute role="OWNER">
            <OwnerOrders />
          </ProtectedRoute>
        }
      />

      <Route
        path="/owner/menu"
        element={
          <ProtectedRoute role="OWNER">
            <OwnerMenu />
          </ProtectedRoute>
        }
      />

      <Route
        path="/owner/analytics"
        element={
          <ProtectedRoute role="OWNER">
            <OwnerAnalytics />
          </ProtectedRoute>
        }
      />

      {/* ================= 404 (MUST BE LAST) ================= */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
