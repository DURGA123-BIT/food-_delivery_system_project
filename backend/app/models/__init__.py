"""
Package for models.
Exposes models for easy import.
"""

from app.models.user import User
from app.models.restaurant import Restaurant
from app.models.menu import Menu

__all__ = ["User", "Restaurant", "Menu"]
