from sqlalchemy import Column, Integer, String, ForeignKey, Float, TIMESTAMP
from app.database import Base
from sqlalchemy.sql import func

class Payment(Base):
    __tablename__ = "payments"

    id = Column(Integer, primary_key=True)
    order_id = Column(Integer, ForeignKey("orders.id"))
    user_id = Column(Integer, ForeignKey("users.id"))
    amount = Column(Float)
    method = Column(String(20))
    status = Column(String(20), default="SUCCESS")
    created_at = Column(TIMESTAMP, server_default=func.now())
