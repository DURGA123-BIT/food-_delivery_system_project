from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from app.database import Base


class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=False)
    restaurant_id = Column(Integer, nullable=False)
    delivery_partner_id = Column(Integer, nullable=True)
    status = Column(String(30), default="PLACED")

    created_at = Column(DateTime)
    delivered_at = Column(DateTime, nullable=True)
