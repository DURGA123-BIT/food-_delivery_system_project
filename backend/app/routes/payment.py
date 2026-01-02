from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.payment import PaymentCreate
from app.models.payment import Payment
from app.models.order import Order
from app.auth import get_current_user

router = APIRouter(prefix="/payments", tags=["Payments"])

@router.post("/")
def make_payment(
    payment: PaymentCreate,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    order = db.query(Order).filter(Order.id == payment.order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    new_payment = Payment(
        order_id=payment.order_id,
        user_id=user.id,
        amount=payment.amount,
        method=payment.method,
        status="SUCCESS"
    )

    db.add(new_payment)

    # ✅ update order status after payment
    order.status = "PLACED"

    db.commit()

    return {"message": "Payment successful"}
