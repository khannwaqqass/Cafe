from pydantic import BaseModel, Field
from typing import List, Dict

class Size(BaseModel):
    name: str
    price: float

class MenuItem(BaseModel):
    id: int
    name: str
    description: str
    image: str
    categoryId: int
    sizes: List[Size]

    class Config:
        json_schema_extra = {
            "example": {
                "id": 101,
                "name": "Cappuccino",
                "description": "Rich espresso with velvety steamed milk",
                "image": "https://example.com/image.jpg",
                "categoryId": 1,
                "sizes": [
                    {"name": "Small", "price": 4.50},
                    {"name": "Medium", "price": 5.50}
                ]
            }
        }
