from pydantic import BaseModel

class MenuCreate(BaseModel):
    name: str
    price: float
    restaurant_id: int
