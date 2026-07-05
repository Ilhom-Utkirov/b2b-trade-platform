from datetime import datetime, timezone

from sqlalchemy import (
    Boolean, Column, DateTime, Float, ForeignKey, Integer, JSON, String, Text,
)

from database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    email = Column(String, unique=True, nullable=False, index=True)
    password_hash = Column(String, nullable=False)
    role = Column(String, nullable=False)  # "admin" | "vendor"


class Category(Base):
    __tablename__ = "categories"

    id = Column(Integer, primary_key=True)
    name_en = Column(String, nullable=False)
    name_uz = Column(String, nullable=False)
    icon = Column(String, default="")
    desc_en = Column(String, default="")
    desc_uz = Column(String, default="")


class Company(Base):
    __tablename__ = "companies"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    company_name = Column(String, nullable=False)
    category_id = Column(Integer, ForeignKey("categories.id"), nullable=True)
    region = Column(String, default="")
    rating = Column(Float, default=0.0)
    status = Column(String, default="draft")  # draft | approved

    description_en = Column(Text, default="")
    description_uz = Column(Text, default="")
    address = Column(String, default="")
    phone = Column(String, default="")
    email = Column(String, default="")
    website = Column(String, default="")

    # Trust / "Alibaba-style" profile fields
    about_en = Column(Text, default="")
    about_uz = Column(Text, default="")
    revenue_band = Column(String, default="")
    founded_year = Column(Integer, nullable=True)
    employee_count = Column(String, default="")
    export_countries = Column(JSON, default=list)
    certificates = Column(JSON, default=list)  # [{title, url}]
    gallery = Column(JSON, default=list)        # [{title, url}]
    ai_generated = Column(Boolean, default=False)


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True)
    company_id = Column(Integer, ForeignKey("companies.id"), nullable=False)
    category_id = Column(Integer, ForeignKey("categories.id"), nullable=True)
    status = Column(String, default="pending")  # pending | approved

    title_en = Column(String, nullable=False)
    title_uz = Column(String, default="")
    description_en = Column(Text, default="")
    description_uz = Column(Text, default="")
    moq = Column(Integer, default=1)
    unit_en = Column(String, default="pcs")
    unit_uz = Column(String, default="dona")
    emoji = Column(String, default="\U0001F4E6")  # package emoji


class PriceTier(Base):
    __tablename__ = "price_tiers"

    id = Column(Integer, primary_key=True)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    min_qty = Column(Integer, nullable=False)
    price = Column(Float, nullable=False)


class Inquiry(Base):
    __tablename__ = "inquiries"

    id = Column(Integer, primary_key=True)
    buyer_name = Column(String, nullable=False)
    buyer_email = Column(String, nullable=False)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=True)
    company_id = Column(Integer, ForeignKey("companies.id"), nullable=True)
    quantity = Column(Integer, default=1)
    message = Column(Text, default="")
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
