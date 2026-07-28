#!/usr/bin/env python3
"""
Seed script to populate MongoDB with initial menu data
Run: python seed_database.py
"""

import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from pathlib import Path
from seed_data import categories, menu_items

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

async def seed_database():
    # Connect to MongoDB
    mongo_url = os.environ['MONGO_URL']
    client = AsyncIOMotorClient(mongo_url)
    db = client[os.environ['DB_NAME']]
    
    print("🌱 Seeding database...")
    
    # Clear existing data
    print("Clearing existing menu data...")
    await db.categories.delete_many({})
    await db.menu_items.delete_many({})
    
    # Insert categories
    print(f"Inserting {len(categories)} categories...")
    await db.categories.insert_many(categories)
    
    # Insert menu items
    print(f"Inserting {len(menu_items)} menu items...")
    await db.menu_items.insert_many(menu_items)
    
    print("✅ Database seeded successfully!")
    
    # Verify data
    cat_count = await db.categories.count_documents({})
    item_count = await db.menu_items.count_documents({})
    print(f"📊 Database contains: {cat_count} categories, {item_count} menu items")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(seed_database())
