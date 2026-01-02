from sqlalchemy import Column, Integer, String, ForeignKey
from app.database import Base

class Restaurant(Base):
    __tablename__ = "restaurants"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    address = Column(String(255), nullable=False)  # ✅ MUST EXIST
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)
