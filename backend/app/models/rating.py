from sqlalchemy import Column, Integer, Text
from app.database import Base


class Rating(Base):
    __tablename__ = "ratings"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=False)
    restaurant_id = Column(Integer, nullable=False)
    order_id = Column(Integer, nullable=False)
    rating = Column(Integer, nullable=False)
    feedback = Column(Text)
