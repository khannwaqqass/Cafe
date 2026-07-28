from fastapi import FastAPI, APIRouter, HTTPException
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

from models.category import Category
from models.menu_item import MenuItem
from models.order import Order, OrderCreate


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
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


# Coffee Shop Menu Routes
@api_router.get("/menu")
async def get_menu():
    """Get all categories with their menu items"""
    try:
        # Get all categories
        categories_cursor = db.categories.find()
        categories = await categories_cursor.to_list(length=100)
        
        # Get all menu items
        items_cursor = db.menu_items.find()
        items = await items_cursor.to_list(length=1000)
        
        # Group items by category
        result_categories = []
        for category in categories:
            category_items = [item for item in items if item.get('categoryId') == category.get('id')]
            # Remove MongoDB _id from items
            for item in category_items:
                item.pop('_id', None)
            
            result_categories.append({
                'id': category.get('id'),
                'name': category.get('name'),
                'number': category.get('number'),
                'description': category.get('description'),
                'items': category_items
            })
        
        return {'categories': result_categories}
    except Exception as e:
        logging.error(f"Error fetching menu: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@api_router.post("/orders")
async def create_order(order_data: OrderCreate):
    """Create a new order"""
    try:
        order = Order(**order_data.model_dump())
        order_dict = order.model_dump()
        
        # Convert datetime to ISO string
        order_dict['createdAt'] = order_dict['createdAt'].isoformat()
        
        result = await db.orders.insert_one(order_dict)
        
        return {
            'orderId': order.orderId,
            'message': 'Order placed successfully',
            'total': order.total
        }
    except Exception as e:
        logging.error(f"Error creating order: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@api_router.get("/orders")
async def get_orders():
    """Get all orders (admin view)"""
    try:
        orders_cursor = db.orders.find().sort('createdAt', -1)
        orders = await orders_cursor.to_list(length=1000)
        
        # Remove MongoDB _id
        for order in orders:
            order.pop('_id', None)
        
        return {'orders': orders}
    except Exception as e:
        logging.error(f"Error fetching orders: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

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