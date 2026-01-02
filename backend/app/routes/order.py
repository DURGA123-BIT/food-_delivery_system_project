from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime

from app.database import get_db
from app.auth import get_current_user
from app.models.order import Order
from app.models.order_item import OrderItem
from app.models.delivery_partner import DeliveryPartner
from app.models.restaurant import Restaurant
from app.schemas.order import OrderCreate

router = APIRouter(prefix="/orders", tags=["Orders"])


# ================= PLACE ORDER =================
@router.post("/")
def place_order(
    order: OrderCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    # 1️⃣ Find available delivery partner
    partner = db.query(DeliveryPartner).filter(
        DeliveryPartner.is_available == True
    ).first()

    if not partner:
        raise HTTPException(
            status_code=400,
            detail="No delivery partner available"
        )

    # 2️⃣ Create Order (ASSIGNED)
    new_order = Order(
        user_id=current_user.id,
        restaurant_id=order.restaurant_id,
        delivery_partner_id=partner.id,
        status="ASSIGNED"
    )

    db.add(new_order)
    db.commit()
    db.refresh(new_order)

    # 3️⃣ Add Order Items
    for item in order.items:
        order_item = OrderItem(
            order_id=new_order.id,
            menu_item_id=item.menu_item_id,
            quantity=item.quantity
        )
        db.add(order_item)

    # 4️⃣ Mark delivery partner unavailable
    partner.is_available = False
    db.commit()

    return {
        "message": "Order placed and delivery partner assigned",
        "order_id": new_order.id,
        "delivery_partner_id": partner.id
    }


# ================= UPDATE ORDER STATUS =================
@router.put("/{order_id}/status")
def update_order_status(
    order_id: int,
    status: str,
    db: Session = Depends(get_db)
):
    order = db.query(Order).filter(Order.id == order_id).first()

    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    order.status = status.upper()

    # If delivered → set delivered time + free partner
    if order.status == "DELIVERED":
        order.delivered_at = datetime.utcnow()

        partner = db.query(DeliveryPartner).filter(
            DeliveryPartner.id == order.delivery_partner_id
        ).first()

        if partner:
            partner.is_available = True

    db.commit()

    return {
        "message": f"Order status updated to {order.status}",
        "order_id": order.id,
        "status": order.status
    }


# ================= GET MY ORDERS (USER) =================
@router.get("/my")
def get_my_orders(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    orders = (
        db.query(Order, Restaurant)
        .join(Restaurant, Order.restaurant_id == Restaurant.id)
        .filter(Order.user_id == current_user.id)
        .all()
    )

    # ✅ FIXED RESPONSE (restaurant_id ADDED)
    return [
        {
            "order_id": order.id,
            "status": order.status,
            "restaurant_id": order.restaurant_id,   # ✅ REQUIRED FIX
            "restaurant_name": restaurant.name
        }
        for order, restaurant in orders
    ]


# ================= GET OWNER ORDERS =================
@router.get("/restaurant")
def get_orders_for_owner(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    # 🔐 Only OWNER allowed
    if current_user.role != "OWNER":
        raise HTTPException(
            status_code=403,
            detail="Only restaurant owners allowed"
        )

    # Find owner's restaurant
    restaurant = db.query(Restaurant).filter(
        Restaurant.owner_id == current_user.id
    ).first()

    if not restaurant:
        return []

    orders = db.query(Order).filter(
        Order.restaurant_id == restaurant.id
    ).all()

    return [
        {
            "order_id": o.id,
            "status": o.status,
            "user_id": o.user_id,
            "delivery_partner_id": o.delivery_partner_id
        }
        for o in orders
    ]
