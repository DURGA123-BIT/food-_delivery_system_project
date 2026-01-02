from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import get_db
from app.models.order import Order
from app.models.rating import Rating

router = APIRouter(prefix="/analytics", tags=["Analytics"])


# ================= AVERAGE DELIVERY TIME =================
@router.get("/avg-delivery-time")
def avg_delivery_time(db: Session = Depends(get_db)):
    """
    Calculates average delivery time in minutes
    (MySQL safe version)
    """

    avg_time_seconds = db.query(
        func.avg(
            func.unix_timestamp(Order.delivered_at) -
            func.unix_timestamp(Order.created_at)
        )
    ).filter(
        Order.delivered_at.isnot(None)
    ).scalar()

    return {
        "average_delivery_time_minutes": round(avg_time_seconds / 60, 2)
        if avg_time_seconds else 0
    }


# ================= PEAK ORDER TIME =================
@router.get("/peak-order-time")
def peak_order_time(db: Session = Depends(get_db)):
    """
    Finds peak order hours
    """

    results = db.query(
        func.hour(Order.created_at).label("hour"),
        func.count(Order.id).label("total_orders")
    ).group_by(
        func.hour(Order.created_at)
    ).order_by(
        func.count(Order.id).desc()
    ).all()

    return [
        {
            "hour": r.hour,
            "orders": r.total_orders
        }
        for r in results
    ]


# ================= BEST RESTAURANTS =================
@router.get("/best-restaurants")
def best_restaurants(db: Session = Depends(get_db)):
    """
    Ranks restaurants by average rating
    """

    results = db.query(
        Rating.restaurant_id,
        func.avg(Rating.rating).label("avg_rating"),
        func.count(Rating.id).label("total_reviews")
    ).group_by(
        Rating.restaurant_id
    ).order_by(
        func.avg(Rating.rating).desc()
    ).all()

    return [
        {
            "restaurant_id": r.restaurant_id,
            "average_rating": round(r.avg_rating, 2),
            "reviews": r.total_reviews
        }
        for r in results
    ]
