# Seed data for coffee shop menu
# This data mirrors the mockMenu.js structure

categories = [
    {
        "id": 1,
        "name": "Espresso",
        "number": "01",
        "description": "Classic espresso-based drinks crafted by expert baristas"
    },
    {
        "id": 2,
        "name": "Cold Brew",
        "number": "02",
        "description": "Smooth, refreshing cold brewed perfection"
    },
    {
        "id": 3,
        "name": "Tea",
        "number": "03",
        "description": "Premium loose-leaf teas from around the world"
    },
    {
        "id": 4,
        "name": "Smoothies",
        "number": "04",
        "description": "Fresh fruit blends packed with vitamins and energy"
    },
    {
        "id": 5,
        "name": "Pastries",
        "number": "05",
        "description": "Freshly baked treats to complement your beverage"
    }
]

menu_items = [
    # Espresso
    {
        "id": 101,
        "name": "Cappuccino",
        "description": "Rich espresso with velvety steamed milk and foam",
        "image": "https://images.unsplash.com/photo-1512568400610-62da28bc8a13",
        "categoryId": 1,
        "sizes": [
            {"name": "Small", "price": 4.50},
            {"name": "Medium", "price": 5.50},
            {"name": "Large", "price": 6.50}
        ]
    },
    {
        "id": 102,
        "name": "Flat White",
        "description": "Smooth microfoam perfectly integrated with espresso",
        "image": "https://images.unsplash.com/photo-1579992357154-faf4bde95b3d",
        "categoryId": 1,
        "sizes": [
            {"name": "Small", "price": 4.75},
            {"name": "Medium", "price": 5.75},
            {"name": "Large", "price": 6.75}
        ]
    },
    {
        "id": 103,
        "name": "Caramel Macchiato",
        "description": "Espresso marked with vanilla-flavored syrup and caramel",
        "image": "https://images.pexels.com/photos/9501559/pexels-photo-9501559.jpeg",
        "categoryId": 1,
        "sizes": [
            {"name": "Small", "price": 5.25},
            {"name": "Medium", "price": 6.25},
            {"name": "Large", "price": 7.25}
        ]
    },
    # Cold Brew
    {
        "id": 201,
        "name": "Classic Cold Brew",
        "description": "Steeped for 16 hours for a smooth, bold flavor",
        "image": "https://images.unsplash.com/photo-1461023058943-07fcbe16d735",
        "categoryId": 2,
        "sizes": [
            {"name": "Small", "price": 4.25},
            {"name": "Medium", "price": 5.25},
            {"name": "Large", "price": 6.25}
        ]
    },
    {
        "id": 202,
        "name": "Vanilla Sweet Cream",
        "description": "Cold brew topped with house-made vanilla sweet cream",
        "image": "https://images.pexels.com/photos/13735958/pexels-photo-13735958.jpeg",
        "categoryId": 2,
        "sizes": [
            {"name": "Small", "price": 5.00},
            {"name": "Medium", "price": 6.00},
            {"name": "Large", "price": 7.00}
        ]
    },
    {
        "id": 203,
        "name": "Nitro Cold Brew",
        "description": "Infused with nitrogen for a cascading, creamy texture",
        "image": "https://images.unsplash.com/photo-1558122104-355edad709f6",
        "categoryId": 2,
        "sizes": [
            {"name": "Small", "price": 5.50},
            {"name": "Medium", "price": 6.50},
            {"name": "Large", "price": 7.50}
        ]
    },
    # Tea
    {
        "id": 301,
        "name": "English Breakfast",
        "description": "Classic black tea blend, bold and invigorating",
        "image": "https://images.pexels.com/photos/31474385/pexels-photo-31474385.jpeg",
        "categoryId": 3,
        "sizes": [
            {"name": "Small", "price": 3.50},
            {"name": "Medium", "price": 4.50},
            {"name": "Large", "price": 5.50}
        ]
    },
    {
        "id": 302,
        "name": "Matcha Latte",
        "description": "Ceremonial grade matcha with steamed milk",
        "image": "https://images.unsplash.com/photo-1531969179221-3946e6b5a5e7",
        "categoryId": 3,
        "sizes": [
            {"name": "Small", "price": 5.25},
            {"name": "Medium", "price": 6.25},
            {"name": "Large", "price": 7.25}
        ]
    },
    {
        "id": 303,
        "name": "Chai Latte",
        "description": "Spiced black tea with warm milk and honey",
        "image": "https://images.unsplash.com/photo-1571934811356-5cc061b6821f",
        "categoryId": 3,
        "sizes": [
            {"name": "Small", "price": 4.75},
            {"name": "Medium", "price": 5.75},
            {"name": "Large", "price": 6.75}
        ]
    },
    # Smoothies
    {
        "id": 401,
        "name": "Berry Blast",
        "description": "Mixed berries, banana, and Greek yogurt",
        "image": "https://images.unsplash.com/photo-1615478503562-ec2d8aa0e24e",
        "categoryId": 4,
        "sizes": [
            {"name": "Small", "price": 6.50},
            {"name": "Medium", "price": 7.50},
            {"name": "Large", "price": 8.50}
        ]
    },
    {
        "id": 402,
        "name": "Tropical Paradise",
        "description": "Mango, pineapple, coconut milk, and passion fruit",
        "image": "https://images.pexels.com/photos/16096610/pexels-photo-16096610.jpeg",
        "categoryId": 4,
        "sizes": [
            {"name": "Small", "price": 6.75},
            {"name": "Medium", "price": 7.75},
            {"name": "Large", "price": 8.75}
        ]
    },
    {
        "id": 403,
        "name": "Green Energy",
        "description": "Spinach, avocado, banana, apple, and spirulina",
        "image": "https://images.unsplash.com/photo-1575159249868-df58bf5e09ec",
        "categoryId": 4,
        "sizes": [
            {"name": "Small", "price": 7.00},
            {"name": "Medium", "price": 8.00},
            {"name": "Large", "price": 9.00}
        ]
    },
    # Pastries
    {
        "id": 501,
        "name": "Butter Croissant",
        "description": "Flaky, buttery layers baked to golden perfection",
        "image": "https://images.unsplash.com/photo-1623334044303-241021148842",
        "categoryId": 5,
        "sizes": [
            {"name": "Regular", "price": 4.50}
        ]
    },
    {
        "id": 502,
        "name": "Chocolate Muffin",
        "description": "Double chocolate chip with a moist, tender crumb",
        "image": "https://images.unsplash.com/photo-1603532648955-039310d9ed75",
        "categoryId": 5,
        "sizes": [
            {"name": "Regular", "price": 4.25}
        ]
    },
    {
        "id": 503,
        "name": "Almond Tart",
        "description": "Sweet almond cream in a buttery pastry shell",
        "image": "https://images.pexels.com/photos/17057406/pexels-photo-17057406.jpeg",
        "categoryId": 5,
        "sizes": [
            {"name": "Regular", "price": 5.50}
        ]
    }
]
