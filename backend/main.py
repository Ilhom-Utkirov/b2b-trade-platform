from dotenv import load_dotenv

load_dotenv()

import os
from typing import Optional

import jwt
from fastapi import Depends, FastAPI, Header, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy import func
from sqlalchemy.orm import Session

import ai
import auth
import models
import seed
from database import Base, SessionLocal, engine, get_db

app = FastAPI(title="B2E API")

origins_env = os.getenv("ALLOWED_ORIGINS", "*")
origins = ["*"] if origins_env.strip() == "*" else [o.strip() for o in origins_env.split(",")]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,  # Bearer tokens only, no cookies -> wildcard origins stay valid
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed.run_seed(db)
    finally:
        db.close()


# ---------------------------------------------------------------------------
# Schemas
# ---------------------------------------------------------------------------

class LoginIn(BaseModel):
    email: str
    password: str


class TierIn(BaseModel):
    min_qty: int
    price: float


class ProductIn(BaseModel):
    title_en: str
    title_uz: str = ""
    category_id: Optional[int] = None
    description_en: str = ""
    description_uz: str = ""
    moq: int = 1
    unit_en: str = "pcs"
    unit_uz: str = "dona"
    tiers: list[TierIn] = []


class CertItem(BaseModel):
    title: str
    url: str = ""


class CompanyUpdateIn(BaseModel):
    company_name: Optional[str] = None
    category_id: Optional[int] = None
    region: Optional[str] = None
    description_en: Optional[str] = None
    description_uz: Optional[str] = None
    address: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    website: Optional[str] = None
    about_en: Optional[str] = None
    about_uz: Optional[str] = None
    revenue_band: Optional[str] = None
    founded_year: Optional[int] = None
    employee_count: Optional[str] = None
    export_countries: Optional[list[str]] = None
    certificates: Optional[list[CertItem]] = None
    gallery: Optional[list[CertItem]] = None


class InquiryIn(BaseModel):
    buyer_name: str
    buyer_email: str
    product_id: Optional[int] = None
    quantity: int = 1
    message: str = ""


class AdminExporterIn(BaseModel):
    company_name: str
    contact_email: str
    contact_phone: str = ""


class AIGenerateIn(BaseModel):
    pitch: str
    company_name: str
    category_id: Optional[int] = None


# ---------------------------------------------------------------------------
# Auth dependencies
# ---------------------------------------------------------------------------

def get_current_claims(authorization: Optional[str] = Header(None)) -> dict:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid Authorization header")
    token = authorization.removeprefix("Bearer ").strip()
    try:
        return auth.decode_token(token)
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid or expired token")


def require_admin(claims: dict = Depends(get_current_claims)) -> dict:
    if claims.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin only")
    return claims


def require_vendor(claims: dict = Depends(get_current_claims)) -> dict:
    if claims.get("role") != "vendor":
        raise HTTPException(status_code=403, detail="Vendor only")
    return claims


# ---------------------------------------------------------------------------
# Serializers
# ---------------------------------------------------------------------------

def category_to_dict(c: models.Category) -> dict:
    return {
        "id": c.id, "name_en": c.name_en, "name_uz": c.name_uz,
        "icon": c.icon, "desc_en": c.desc_en, "desc_uz": c.desc_uz,
    }


def company_to_dict(c: models.Company) -> dict:
    return {
        "id": c.id, "user_id": c.user_id, "company_name": c.company_name,
        "category_id": c.category_id, "region": c.region, "rating": c.rating,
        "status": c.status,
        "description_en": c.description_en, "description_uz": c.description_uz,
        "address": c.address, "phone": c.phone, "email": c.email, "website": c.website,
        "about_en": c.about_en, "about_uz": c.about_uz, "revenue_band": c.revenue_band,
        "founded_year": c.founded_year, "employee_count": c.employee_count,
        "export_countries": c.export_countries or [],
        "certificates": c.certificates or [], "gallery": c.gallery or [],
        "ai_generated": c.ai_generated,
    }


def product_to_dict(p: models.Product, db: Session) -> dict:
    price_from = (
        db.query(func.min(models.PriceTier.price))
        .filter(models.PriceTier.product_id == p.id)
        .scalar()
    )
    return {
        "id": p.id, "company_id": p.company_id, "category_id": p.category_id,
        "status": p.status, "title_en": p.title_en, "title_uz": p.title_uz,
        "description_en": p.description_en, "description_uz": p.description_uz,
        "moq": p.moq, "unit_en": p.unit_en, "unit_uz": p.unit_uz, "emoji": p.emoji,
        "price_from": price_from,
    }


def tier_to_dict(t: models.PriceTier) -> dict:
    return {"id": t.id, "product_id": t.product_id, "min_qty": t.min_qty, "price": t.price}


def inquiry_to_dict(q: models.Inquiry, db: Session) -> dict:
    product = db.get(models.Product, q.product_id) if q.product_id else None
    return {
        "id": q.id, "buyer_name": q.buyer_name, "buyer_email": q.buyer_email,
        "product_id": q.product_id, "company_id": q.company_id, "quantity": q.quantity,
        "message": q.message, "created_at": q.created_at.isoformat() if q.created_at else None,
        "product_title": product.title_en if product else None,
    }


# ---------------------------------------------------------------------------
# Auth routes
# ---------------------------------------------------------------------------

@app.post("/api/auth/login")
def login(body: LoginIn, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == body.email.lower().strip()).first()
    if not user or not auth.verify_password(body.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    company = None
    if user.role == "vendor":
        company = db.query(models.Company).filter(models.Company.user_id == user.id).first()

    token = auth.create_token(user.id, user.role, company.id if company else None)
    return {
        "token": token, "role": user.role, "email": user.email,
        "company_id": company.id if company else None,
    }


@app.get("/api/admin/stats")
def admin_stats(claims: dict = Depends(require_admin), db: Session = Depends(get_db)):
    return {
        "companies": db.query(models.Company).count(),
        "pending_products": db.query(models.Product).filter(models.Product.status == "pending").count(),
        "inquiries": db.query(models.Inquiry).count(),
        "users": db.query(models.User).count(),
    }


@app.post("/api/admin/exporters")
def create_exporter(
    body: AdminExporterIn,
    claims: dict = Depends(require_admin),
    db: Session = Depends(get_db),
):
    email = body.contact_email.lower().strip()
    if db.query(models.User).filter(models.User.email == email).first():
        raise HTTPException(status_code=409, detail="A user with this email already exists")

    temp_password = auth.generate_temp_password()
    user = models.User(email=email, role="vendor", password_hash=auth.hash_password(temp_password))
    db.add(user)
    db.commit()
    db.refresh(user)

    company = models.Company(
        user_id=user.id, company_name=body.company_name, status="draft",
        phone=body.contact_phone, email=email,
        export_countries=[], certificates=[], gallery=[],
    )
    db.add(company)
    db.commit()
    db.refresh(company)

    return {"login_email": email, "temp_password": temp_password, "company_id": company.id}


# ---------------------------------------------------------------------------
# Categories
# ---------------------------------------------------------------------------

@app.get("/api/categories")
def list_categories(db: Session = Depends(get_db)):
    return [category_to_dict(c) for c in db.query(models.Category).all()]


# ---------------------------------------------------------------------------
# Companies
# ---------------------------------------------------------------------------

@app.get("/api/companies")
def list_companies(
    region: Optional[str] = None,
    categoryId: Optional[int] = None,
    minRating: Optional[float] = None,
    db: Session = Depends(get_db),
):
    q = db.query(models.Company).filter(models.Company.status == "approved")
    if region:
        q = q.filter(models.Company.region == region)
    if categoryId:
        q = q.filter(models.Company.category_id == categoryId)
    if minRating:
        q = q.filter(models.Company.rating >= minRating)
    return [company_to_dict(c) for c in q.all()]


@app.get("/api/companies/{company_id}")
def get_company(company_id: int, db: Session = Depends(get_db)):
    company = db.get(models.Company, company_id)
    if not company:
        raise HTTPException(status_code=404, detail="Company not found")
    return company_to_dict(company)


@app.put("/api/companies/{company_id}")
def update_company(
    company_id: int,
    body: CompanyUpdateIn,
    claims: dict = Depends(require_vendor),
    db: Session = Depends(get_db),
):
    if claims.get("company_id") != company_id:
        raise HTTPException(status_code=403, detail="You can only edit your own company")
    company = db.get(models.Company, company_id)
    if not company:
        raise HTTPException(status_code=404, detail="Company not found")

    updates = body.model_dump(exclude_unset=True)
    for key, value in updates.items():
        if key in ("certificates", "gallery") and value is not None:
            value = [item if isinstance(item, dict) else item.model_dump() for item in value]
        setattr(company, key, value)

    if company.status == "draft":
        company.status = "approved"

    db.commit()
    db.refresh(company)
    return company_to_dict(company)


@app.get("/api/companies/{company_id}/inquiries")
def get_company_inquiries(
    company_id: int,
    claims: dict = Depends(require_vendor),
    db: Session = Depends(get_db),
):
    if claims.get("company_id") != company_id:
        raise HTTPException(status_code=403, detail="You can only view your own inquiries")
    rows = db.query(models.Inquiry).filter(models.Inquiry.company_id == company_id).all()
    return [inquiry_to_dict(q, db) for q in rows]


# ---------------------------------------------------------------------------
# Products
# ---------------------------------------------------------------------------

@app.get("/api/products")
def list_products(
    categoryId: Optional[int] = None,
    companyId: Optional[int] = None,
    db: Session = Depends(get_db),
):
    q = db.query(models.Product)
    if companyId:
        # The vendor dashboard lists its own products including pending ones.
        q = q.filter(models.Product.company_id == companyId)
    else:
        q = q.filter(models.Product.status == "approved")
    if categoryId:
        q = q.filter(models.Product.category_id == categoryId)
    return [product_to_dict(p, db) for p in q.all()]


@app.get("/api/products/{product_id}")
def get_product(product_id: int, db: Session = Depends(get_db)):
    product = db.get(models.Product, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product_to_dict(product, db)


@app.get("/api/products/{product_id}/price-tiers")
def get_price_tiers(product_id: int, db: Session = Depends(get_db)):
    rows = (
        db.query(models.PriceTier)
        .filter(models.PriceTier.product_id == product_id)
        .order_by(models.PriceTier.min_qty)
        .all()
    )
    return [tier_to_dict(t) for t in rows]


@app.post("/api/products")
def create_product(
    body: ProductIn,
    claims: dict = Depends(require_vendor),
    db: Session = Depends(get_db),
):
    company_id = claims.get("company_id")
    product = models.Product(
        company_id=company_id, category_id=body.category_id, status="pending",
        title_en=body.title_en, title_uz=body.title_uz,
        description_en=body.description_en, description_uz=body.description_uz,
        moq=body.moq, unit_en=body.unit_en, unit_uz=body.unit_uz,
    )
    db.add(product)
    db.commit()
    db.refresh(product)

    for tier in body.tiers:
        db.add(models.PriceTier(product_id=product.id, min_qty=tier.min_qty, price=tier.price))
    db.commit()

    return product_to_dict(product, db)


@app.put("/api/products/{product_id}")
def update_product(
    product_id: int,
    body: ProductIn,
    claims: dict = Depends(require_vendor),
    db: Session = Depends(get_db),
):
    product = db.get(models.Product, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    if product.company_id != claims.get("company_id"):
        raise HTTPException(status_code=403, detail="You can only edit your own products")

    for key, value in body.model_dump(exclude={"tiers"}).items():
        setattr(product, key, value)

    db.query(models.PriceTier).filter(models.PriceTier.product_id == product.id).delete()
    for tier in body.tiers:
        db.add(models.PriceTier(product_id=product.id, min_qty=tier.min_qty, price=tier.price))

    db.commit()
    db.refresh(product)
    return product_to_dict(product, db)


@app.delete("/api/products/{product_id}")
def delete_product(
    product_id: int,
    claims: dict = Depends(require_vendor),
    db: Session = Depends(get_db),
):
    product = db.get(models.Product, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    if product.company_id != claims.get("company_id"):
        raise HTTPException(status_code=403, detail="You can only delete your own products")

    db.query(models.PriceTier).filter(models.PriceTier.product_id == product.id).delete()
    db.delete(product)
    db.commit()
    return {"ok": True}


# ---------------------------------------------------------------------------
# Inquiries
# ---------------------------------------------------------------------------

@app.post("/api/inquiries")
def create_inquiry(body: InquiryIn, db: Session = Depends(get_db)):
    company_id = None
    if body.product_id:
        product = db.get(models.Product, body.product_id)
        company_id = product.company_id if product else None

    inquiry = models.Inquiry(
        buyer_name=body.buyer_name, buyer_email=body.buyer_email,
        product_id=body.product_id, company_id=company_id,
        quantity=body.quantity, message=body.message,
    )
    db.add(inquiry)
    db.commit()
    db.refresh(inquiry)
    return inquiry_to_dict(inquiry, db)


# ---------------------------------------------------------------------------
# Search
# ---------------------------------------------------------------------------

@app.get("/api/search")
def search(q: str = Query(...), db: Session = Depends(get_db)):
    like = f"%{q.lower()}%"
    products = (
        db.query(models.Product)
        .filter(
            models.Product.status == "approved",
            func.lower(models.Product.title_en).like(like)
            | func.lower(models.Product.title_uz).like(like)
            | func.lower(models.Product.description_en).like(like),
        )
        .all()
    )
    companies = (
        db.query(models.Company)
        .filter(
            models.Company.status == "approved",
            func.lower(models.Company.company_name).like(like)
            | func.lower(models.Company.description_en).like(like)
            | func.lower(models.Company.region).like(like),
        )
        .all()
    )
    return {
        "products": [product_to_dict(p, db) for p in products],
        "companies": [company_to_dict(c) for c in companies],
    }


# ---------------------------------------------------------------------------
# AI profile generation
# ---------------------------------------------------------------------------

@app.post("/api/ai/generate-profile")
async def generate_profile(
    body: AIGenerateIn,
    claims: dict = Depends(require_vendor),
    db: Session = Depends(get_db),
):
    categories = [category_to_dict(c) for c in db.query(models.Category).all()]
    try:
        draft = await ai.generate_profile_draft(body.pitch, body.company_name, categories)
    except Exception as e:  # noqa: BLE001 - surface any Gemini/network failure to the client
        raise HTTPException(status_code=502, detail=f"AI generation failed: {e}")
    return draft
