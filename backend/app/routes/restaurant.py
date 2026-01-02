from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.restaurant import Restaurant
from app.schemas.restaurant import RestaurantCreate
from app.auth import get_current_user

router = APIRouter(prefix="/restaurants", tags=["Restaurants"])


# ================= CREATE RESTAURANT (OWNER ONLY) =================
@router.post("/")
def create_restaurant(
    restaurant: RestaurantCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user.role != "OWNER":
        raise HTTPException(
            status_code=403,
            detail="Only owners allowed"
        )

    new_restaurant = Restaurant(
        name=restaurant.name,
        address=restaurant.address,
        owner_id=current_user.id
    )

    db.add(new_restaurant)
    db.commit()
    db.refresh(new_restaurant)

    return new_restaurant


# ================= GET ALL RESTAURANTS =================
@router.get("/")
def get_restaurants(
    db: Session = Depends(get_db)
):
    return db.query(Restaurant).all()
