from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import get_db
from app.auth import get_current_user
from app.models.rating import Rating
from app.schemas.rating import RatingCreate

router = APIRouter(prefix="/ratings", tags=["Ratings"])


@router.post("/")
def add_rating(
    data: RatingCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    # Prevent duplicate rating for same order
    existing = db.query(Rating).filter(
        Rating.order_id == data.order_id,
        Rating.user_id == current_user.id
    ).first()

    if existing:
        raise HTTPException(status_code=400, detail="Rating already submitted")

    new_rating = Rating(
        user_id=current_user.id,
        restaurant_id=data.restaurant_id,
        order_id=data.order_id,
        rating=data.rating,
        feedback=data.feedback
    )

    db.add(new_rating)
    db.commit()

    return {"message": "Rating submitted successfully"}


@router.get("/restaurant/{restaurant_id}")
def get_restaurant_rating(
    restaurant_id: int,
    db: Session = Depends(get_db)
):
    avg_rating = db.query(func.avg(Rating.rating)).filter(
        Rating.restaurant_id == restaurant_id
    ).scalar()

    return {
        "restaurant_id": restaurant_id,
        "average_rating": round(avg_rating, 2) if avg_rating else 0
    }
