from pydantic import BaseModel, Field


class RatingCreate(BaseModel):
    order_id: int
    restaurant_id: int
    rating: int = Field(ge=1, le=5)
    feedback: str | None = None
