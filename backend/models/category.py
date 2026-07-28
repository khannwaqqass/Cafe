from pydantic import BaseModel, Field
from typing import List

class Category(BaseModel):
    id: int
    name: str
    number: str
    description: str

    class Config:
        json_schema_extra = {
            "example": {
                "id": 1,
                "name": "Espresso",
                "number": "01",
                "description": "Classic espresso-based drinks"
            }
        }
