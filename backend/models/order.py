from pydantic import BaseModel, Field
from typing import List
from datetime import datetime
import uuid

class OrderSize(BaseModel):
    name: str
    price: float

class OrderItem(BaseModel):
    id: int
    name: str
    image: str
    selectedSize: OrderSize
    quantity: int

class OrderCreate(BaseModel):
    items: List[OrderItem]
    total: float

class Order(BaseModel):
    orderId: str = Field(default_factory=lambda: str(uuid.uuid4()))
    items: List[OrderItem]
    total: float
    status: str = "pending"
    createdAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        json_schema_extra = {
            "example": {
                "orderId": "123e4567-e89b-12d3-a456-426614174000",
                "items": [
                    {
                        "id": 101,
                        "name": "Cappuccino",
                        "image": "https://example.com/image.jpg",
                        "selectedSize": {"name": "Medium", "price": 5.50},
                        "quantity": 2
                    }
                ],
                "total": 11.00,
                "status": "pending"
            }
        }
