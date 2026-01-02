from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.menu import Menu
from app.models.restaurant import Restaurant
from app.models.user import User
from app.schemas.menu import MenuCreate
from app.dependencies import get_current_user

router = APIRouter(prefix="/menus", tags=["Menus"])


# ================= ADD MENU ITEM (OWNER ONLY) =================
@router.post("/", status_code=201)
def add_menu(
    menu: MenuCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if current_user.role != "OWNER":
        raise HTTPException(status_code=403, detail="Only owners can add menu")

    restaurant = db.query(Restaurant).filter(
        Restaurant.id == menu.restaurant_id,
        Restaurant.owner_id == current_user.id
    ).first()

    if not restaurant:
        raise HTTPException(status_code=404, detail="Restaurant not found")

    new_menu = Menu(
        name=menu.name,
        price=menu.price,
        restaurant_id=menu.restaurant_id
    )

    db.add(new_menu)
    db.commit()
    db.refresh(new_menu)

    return new_menu


# ================= GET MENU BY RESTAURANT (USER) =================
@router.get("/{restaurant_id}")
def get_menu_by_restaurant(
    restaurant_id: int,
    db: Session = Depends(get_db)
):
    menus = db.query(Menu).filter(
        Menu.restaurant_id == restaurant_id
    ).all()

    if not menus:
        raise HTTPException(status_code=404, detail="No menu items found")

    return menus


# ================= GET OWNER MENUS (OWNER DASHBOARD) =================
@router.get("/owner/my")
def get_owner_menus(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if current_user.role != "OWNER":
        raise HTTPException(status_code=403, detail="Only owners allowed")

    menus = (
        db.query(Menu)
        .join(Restaurant)
        .filter(Restaurant.owner_id == current_user.id)
        .all()
    )

    return menus


# ================= UPDATE MENU =================
@router.put("/{menu_id}")
def update_menu(
    menu_id: int,
    menu: MenuCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    item = (
        db.query(Menu)
        .join(Restaurant)
        .filter(
            Menu.id == menu_id,
            Restaurant.owner_id == current_user.id
        )
        .first()
    )

    if not item:
        raise HTTPException(status_code=404, detail="Menu item not found")

    item.name = menu.name
    item.price = menu.price

    db.commit()
    db.refresh(item)

    return item


# ================= DELETE MENU =================
@router.delete("/{menu_id}", status_code=204)
def delete_menu(
    menu_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    item = (
        db.query(Menu)
        .join(Restaurant)
        .filter(
            Menu.id == menu_id,
            Restaurant.owner_id == current_user.id
        )
        .first()
    )

    if not item:
        raise HTTPException(status_code=404, detail="Menu item not found")

    db.delete(item)
    db.commit()
