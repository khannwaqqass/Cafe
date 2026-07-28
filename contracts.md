# API Contracts & Integration Protocol

## Current State
**Mock Data Location**: `/app/frontend/src/data/mockMenu.js`
- Contains 5 categories (Espresso, Cold Brew, Tea, Smoothies, Pastries)
- Each category has 3 menu items with images, descriptions, and size options
- Hero section data

## Database Models

### 1. Category
```python
{
  "_id": ObjectId,
  "id": int,
  "name": str,
  "number": str,  # "01", "02", etc.
  "description": str
}
```

### 2. MenuItem
```python
{
  "_id": ObjectId,
  "id": int,
  "name": str,
  "description": str,
  "image": str,  # URL
  "categoryId": int,
  "sizes": [
    {
      "name": str,  # "Small", "Medium", "Large", "Regular"
      "price": float
    }
  ]
}
```

### 3. Order
```python
{
  "_id": ObjectId,
  "orderId": str,  # UUID
  "items": [
    {
      "id": int,
      "name": str,
      "image": str,
      "selectedSize": {
        "name": str,
        "price": float
      },
      "quantity": int
    }
  ],
  "total": float,
  "status": str,  # "pending", "completed"
  "createdAt": datetime
}
```

## API Endpoints

### GET /api/menu
**Purpose**: Get all categories with their menu items
**Response**:
```json
{
  "categories": [
    {
      "id": 1,
      "name": "Espresso",
      "number": "01",
      "description": "...",
      "items": [...]
    }
  ]
}
```

### POST /api/orders
**Purpose**: Create a new order
**Request Body**:
```json
{
  "items": [
    {
      "id": 101,
      "name": "Cappuccino",
      "image": "...",
      "selectedSize": {"name": "Medium", "price": 5.50},
      "quantity": 2
    }
  ],
  "total": 11.00
}
```
**Response**:
```json
{
  "orderId": "uuid",
  "message": "Order placed successfully",
  "total": 11.00
}
```

### GET /api/orders (Optional - Admin)
**Purpose**: Get all orders
**Response**:
```json
{
  "orders": [...]
}
```

## Implementation Steps

### Backend
1. Create MongoDB models in `/app/backend/models/`
2. Create seed script to populate database with mock data
3. Implement API routes in `/app/backend/server.py`
4. Test endpoints with curl

### Frontend Integration
1. Create API service file: `/app/frontend/src/services/api.js`
2. Replace mock data with API calls in App.js
3. Update CartSidebar to call POST /api/orders
4. Remove mockMenu.js import
5. Add loading states and error handling

## Migration Notes
- All data from mockMenu.js will be seeded into MongoDB
- Frontend structure remains the same
- Cart functionality will persist orders to backend
- LocalStorage still used for cart state (client-side)
