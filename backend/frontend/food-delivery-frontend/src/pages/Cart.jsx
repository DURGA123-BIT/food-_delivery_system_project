import { useCart } from "../context/CartContext"
import axios from "axios"
import toast from "react-hot-toast"
import "../styles/Cart.css"

function Cart() {
  const { cart, clearCart } = useCart()

  const placeOrder = async () => {
    if (cart.length === 0) {
      toast.error("❌ Cart is empty")
      return
    }

    const token = localStorage.getItem("access_token")
    if (!token) {
      toast.error("❌ Please login again")
      return
    }

    const items = cart.map((item) => ({
      menu_item_id: item.id, // ✅ CORRECT
      quantity: 1,
    }))

    try {
      await axios.post(
        "http://127.0.0.1:8000/orders/",
        {
          restaurant_id: cart[0].restaurant_id,
          items: items,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )

      toast.success("Order placed successfully 🍽️")
      clearCart()
    } catch (error) {
      console.error("Order error:", error.response?.data)
      toast.error("Failed to place order ❌")
    }
  }

  return (
    <div className="cart-page">
      <h1>🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              <span>{item.name}</span>
              <span>₹{item.price}</span>
            </div>
          ))}

          <button className="place-btn" onClick={placeOrder}>
            Place Order
          </button>
        </>
      )}
    </div>
  )
}

export default Cart
