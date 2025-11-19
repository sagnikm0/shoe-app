import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Sample shoe data
shoes_data = [
    {
        "id": "1",
        "name": "Air Zoom Pegasus 40",
        "brand": "Nike",
        "price": 139.99,
        "description": "Responsive cushioning in the Pegasus provides an energized ride for everyday road running. Experience lighter-weight energy return with dual Air Zoom units.",
        "category": "running",
        "sizes": [7.0, 7.5, 8.0, 8.5, 9.0, 9.5, 10.0, 10.5, 11.0, 11.5, 12.0],
        "colors": ["Black/White", "Blue/Orange", "Grey/Volt"],
        "images": ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"],
        "featured": True,
        "stock": 50,
        "rating": 4.5,
        "reviews_count": 234
    },
    {
        "id": "2",
        "name": "Ultraboost 23",
        "brand": "Adidas",
        "price": 189.99,
        "description": "Feel the energy return with every step. The Ultraboost 23 features responsive Boost cushioning and a Primeknit upper for adaptive comfort.",
        "category": "running",
        "sizes": [7.0, 7.5, 8.0, 8.5, 9.0, 9.5, 10.0, 10.5, 11.0, 11.5, 12.0],
        "colors": ["Core Black", "Cloud White", "Solar Red"],
        "images": ["https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800"],
        "featured": True,
        "stock": 45,
        "rating": 4.7,
        "reviews_count": 189
    },
    {
        "id": "3",
        "name": "LeBron XXI",
        "brand": "Nike",
        "price": 199.99,
        "description": "Designed for explosive power and court control. The LeBron XXI features Zoom Air cushioning and a lightweight, supportive upper.",
        "category": "basketball",
        "sizes": [8.0, 8.5, 9.0, 9.5, 10.0, 10.5, 11.0, 11.5, 12.0, 12.5, 13.0],
        "colors": ["Lakers Purple", "Black/Gold", "White/Red"],
        "images": ["https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=800"],
        "featured": True,
        "stock": 30,
        "rating": 4.8,
        "reviews_count": 156
    },
    {
        "id": "4",
        "name": "Dame 8",
        "brand": "Adidas",
        "price": 119.99,
        "description": "Damian Lillard's signature shoe delivers explosive speed and court feel. Lightweight Bounce cushioning provides responsive comfort.",
        "category": "basketball",
        "sizes": [8.0, 8.5, 9.0, 9.5, 10.0, 10.5, 11.0, 11.5, 12.0, 12.5, 13.0],
        "colors": ["Black/Red", "White/Blue", "Grey/Orange"],
        "images": ["https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800"],
        "featured": False,
        "stock": 40,
        "rating": 4.4,
        "reviews_count": 98
    },
    {
        "id": "5",
        "name": "Air Force 1 '07",
        "brand": "Nike",
        "price": 109.99,
        "description": "The radiance lives on in the Nike Air Force 1 '07, the basketball original that puts a fresh spin on what you know best.",
        "category": "lifestyle",
        "sizes": [6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0, 9.5, 10.0, 10.5, 11.0, 11.5, 12.0],
        "colors": ["Triple White", "Triple Black", "White/Black"],
        "images": ["https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800"],
        "featured": True,
        "stock": 100,
        "rating": 4.9,
        "reviews_count": 567
    },
    {
        "id": "6",
        "name": "Stan Smith",
        "brand": "Adidas",
        "price": 89.99,
        "description": "Clean, classic, and iconic. The Stan Smith is a timeless tennis shoe that's become a lifestyle staple.",
        "category": "lifestyle",
        "sizes": [6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0, 9.5, 10.0, 10.5, 11.0, 11.5, 12.0],
        "colors": ["White/Green", "White/Navy", "All White"],
        "images": ["https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800"],
        "featured": True,
        "stock": 80,
        "rating": 4.6,
        "reviews_count": 423
    },
    {
        "id": "7",
        "name": "Metcon 9",
        "brand": "Nike",
        "price": 149.99,
        "description": "Built for the toughest workouts. The Metcon 9 provides stability for lifting and flexibility for cardio.",
        "category": "training",
        "sizes": [7.0, 7.5, 8.0, 8.5, 9.0, 9.5, 10.0, 10.5, 11.0, 11.5, 12.0],
        "colors": ["Black/Volt", "White/Red", "Grey/Blue"],
        "images": ["https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800"],
        "featured": False,
        "stock": 35,
        "rating": 4.7,
        "reviews_count": 145
    },
    {
        "id": "8",
        "name": "Dropset 2",
        "brand": "Adidas",
        "price": 129.99,
        "description": "Maximum stability for heavy lifts. The wide, flat base and dual-density midsole provide a solid foundation.",
        "category": "training",
        "sizes": [7.0, 7.5, 8.0, 8.5, 9.0, 9.5, 10.0, 10.5, 11.0, 11.5, 12.0],
        "colors": ["Core Black", "Grey/Orange", "White/Black"],
        "images": ["https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800"],
        "featured": False,
        "stock": 25,
        "rating": 4.5,
        "reviews_count": 87
    },
    {
        "id": "9",
        "name": "React Infinity Run 4",
        "brand": "Nike",
        "price": 159.99,
        "description": "Designed to help reduce injury and keep you running. Nike React foam provides smooth, responsive cushioning.",
        "category": "running",
        "sizes": [7.0, 7.5, 8.0, 8.5, 9.0, 9.5, 10.0, 10.5, 11.0, 11.5, 12.0],
        "colors": ["Black/White", "Blue/Pink", "Grey/Volt"],
        "images": ["https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800"],
        "featured": False,
        "stock": 55,
        "rating": 4.6,
        "reviews_count": 201
    },
    {
        "id": "10",
        "name": "Supernova Rise",
        "brand": "Adidas",
        "price": 139.99,
        "description": "Comfort for the long run. The Supernova Rise features Dreamstrike+ cushioning for a plush, energized ride.",
        "category": "running",
        "sizes": [7.0, 7.5, 8.0, 8.5, 9.0, 9.5, 10.0, 10.5, 11.0, 11.5, 12.0],
        "colors": ["Core Black", "Cloud White", "Solar Yellow"],
        "images": ["https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800"],
        "featured": False,
        "stock": 42,
        "rating": 4.4,
        "reviews_count": 134
    },
    {
        "id": "11",
        "name": "Jordan 1 Retro High",
        "brand": "Nike",
        "price": 179.99,
        "description": "The iconic silhouette that started it all. Premium leather and classic colorways make this a must-have.",
        "category": "lifestyle",
        "sizes": [7.0, 7.5, 8.0, 8.5, 9.0, 9.5, 10.0, 10.5, 11.0, 11.5, 12.0, 13.0],
        "colors": ["Chicago", "Bred", "Royal Blue"],
        "images": ["https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800"],
        "featured": True,
        "stock": 20,
        "rating": 5.0,
        "reviews_count": 789
    },
    {
        "id": "12",
        "name": "Forum Low",
        "brand": "Adidas",
        "price": 99.99,
        "description": "Basketball heritage meets street style. The Forum Low features a classic design with modern comfort.",
        "category": "lifestyle",
        "sizes": [6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0, 9.5, 10.0, 10.5, 11.0, 11.5, 12.0],
        "colors": ["White/Blue", "Black/White", "Cream/Brown"],
        "images": ["https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800"],
        "featured": False,
        "stock": 65,
        "rating": 4.3,
        "reviews_count": 167
    }
]

async def seed_database():
    print("Starting database seeding...")
    
    # Clear existing data
    await db.shoes.delete_many({})
    await db.cart.delete_many({})
    await db.orders.delete_many({})
    print("Cleared existing data")
    
    # Insert shoes
    result = await db.shoes.insert_many(shoes_data)
    print(f"Inserted {len(result.inserted_ids)} shoes")
    
    print("Database seeding completed!")
    client.close()

if __name__ == "__main__":
    asyncio.run(seed_database())
