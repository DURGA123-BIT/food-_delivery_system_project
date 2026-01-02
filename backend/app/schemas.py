"""
Backward compatibility shim. The real schemas are now in:
- app/user_schemas.py (UserCreate, UserLogin)
- app/schemas/ package (RestaurantCreate, MenuCreate)
"""
# This file is kept only for backward compatibility.
# Import from app.user_schemas or app.schemas.* instead.
