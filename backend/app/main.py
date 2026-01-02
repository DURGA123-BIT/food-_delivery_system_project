from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from slowapi import Limiter
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from slowapi.middleware import SlowAPIMiddleware

from app.database import Base, engine
from app.routes import (
    auth,
    restaurant,
    menu,
    order,
    rating,
    analytics,
    payment,   # ✅ STEP 9.3 – IMPORT PAYMENT
)

# ================= DATABASE =================
Base.metadata.create_all(bind=engine)

# ================= APP =================
app = FastAPI(title="Food Delivery System API")

# ================= CORS =================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ================= RATE LIMITER =================
limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_middleware(SlowAPIMiddleware)

@app.exception_handler(RateLimitExceeded)
def rate_limit_handler(request: Request, exc: RateLimitExceeded):
    return JSONResponse(
        status_code=429,
        content={"detail": "Too many requests, please try again later"},
    )

# ================= REGISTER ROUTERS =================
app.include_router(auth.router)         # /register, /login
app.include_router(restaurant.router)   # /restaurants
app.include_router(menu.router)         # /menus
app.include_router(order.router)        # /orders
app.include_router(rating.router)       # /ratings
app.include_router(analytics.router)    # /analytics
app.include_router(payment.router)      # ✅ /payment

# ================= ROOT =================
@app.get("/")
def root():
    return {"message": "Food Delivery API running"}
