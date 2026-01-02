import axios from "axios"
import { useNavigate, useLocation } from "react-router-dom"

export default function Payment() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const { orderId, amount } = state

  const pay = async (method) => {
    const token = localStorage.getItem("access_token")

    await axios.post(
      "http://127.0.0.1:8000/payments/",
      {
        order_id: orderId,
        amount,
        method
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    alert("✅ Payment Successful")
    navigate("/my-orders")
  }

  return (
    <div className="payment-page">
      <h2>💳 Payment</h2>
      <p>Total Amount: ₹{amount}</p>

      <button onClick={() => pay("ONLINE")}>
        Pay Online
      </button>

      <button onClick={() => pay("COD")}>
        Cash on Delivery
      </button>
    </div>
  )
}
