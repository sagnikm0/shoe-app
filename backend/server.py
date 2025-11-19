from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Define Models
class Shoe(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    brand: str
    price: float
    description: str
    category: str  # running, basketball, lifestyle, training
    sizes: List[float]
    colors: List[str]
    images: List[str]
    featured: bool = False
    stock: int = 0
    rating: float = 0.0
    reviews_count: int = 0

class ShoeCreate(BaseModel):
    name: str
    brand: str
    price: float
    description: str
    category: str
    sizes: List[float]
    colors: List[str]
    images: List[str]
    featured: bool = False
    stock: int = 0

class CartItem(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    shoe_id: str
    size: float
    color: str
    quantity: int
    user_id: str

class CartItemCreate(BaseModel):
    shoe_id: str
    size: float
    color: str
    quantity: int
    user_id: str

class Order(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    items: List[dict]
    total: float
    status: str  # pending, processing, shipped, delivered
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class OrderCreate(BaseModel):
    user_id: str
    items: List[dict]
    total: float

# Shoes endpoints
@api_router.get("/")
async def root():
    return {"message": "Shoe Store API"}

@api_router.post("/shoes", response_model=Shoe)
async def create_shoe(shoe: ShoeCreate):
    shoe_obj = Shoe(**shoe.model_dump())
    doc = shoe_obj.model_dump()
    await db.shoes.insert_one(doc)
    return shoe_obj

@api_router.get("/shoes", response_model=List[Shoe])
async def get_shoes(category: str = None, featured: bool = None):
    query = {}
    if category:
        query["category"] = category
    if featured is not None:
        query["featured"] = featured
    
    shoes = await db.shoes.find(query, {"_id": 0}).to_list(1000)
    return shoes

@api_router.get("/shoes/{shoe_id}", response_model=Shoe)
async def get_shoe(shoe_id: str):
    shoe = await db.shoes.find_one({"id": shoe_id}, {"_id": 0})
    if not shoe:
        return {"error": "Shoe not found"}
    return shoe

@api_router.put("/shoes/{shoe_id}", response_model=Shoe)
async def update_shoe(shoe_id: str, shoe: ShoeCreate):
    shoe_dict = shoe.model_dump()
    await db.shoes.update_one({"id": shoe_id}, {"\$set": shoe_dict})
    updated_shoe = await db.shoes.find_one({"id": shoe_id}, {"_id": 0})
    return updated_shoe

@api_router.delete("/shoes/{shoe_id}")
async def delete_shoe(shoe_id: str):
    result = await db.shoes.delete_one({"id": shoe_id})
    return {"deleted": result.deleted_count > 0}

# Cart endpoints
@api_router.post("/cart", response_model=CartItem)
async def add_to_cart(item: CartItemCreate):
    cart_item = CartItem(**item.model_dump())
    doc = cart_item.model_dump()
    await db.cart.insert_one(doc)
    return cart_item

@api_router.get("/cart/{user_id}", response_model=List[CartItem])
async def get_cart(user_id: str):
    items = await db.cart.find({"user_id": user_id}, {"_id": 0}).to_list(1000)
    return items

@api_router.delete("/cart/{item_id}")
async def remove_from_cart(item_id: str):
    result = await db.cart.delete_one({"id": item_id})
    return {"deleted": result.deleted_count > 0}

@api_router.delete("/cart/user/{user_id}")
async def clear_cart(user_id: str):
    result = await db.cart.delete_many({"user_id": user_id})
    return {"deleted": result.deleted_count}

# Order endpoints
@api_router.post("/orders", response_model=Order)
async def create_order(order: OrderCreate):
    order_obj = Order(**order.model_dump())
    doc = order_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.orders.insert_one(doc)
    return order_obj

@api_router.get("/orders/{user_id}", response_model=List[Order])
async def get_orders(user_id: str):
    orders = await db.orders.find({"user_id": user_id}, {"_id": 0}).to_list(1000)
    for order in orders:
        if isinstance(order['created_at'], str):
            order['created_at'] = datetime.fromisoformat(order['created_at'])
    return orders

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)

logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
