# API Documentation

Base URL: `http://localhost:5000/api`

## Authentication

All protected routes require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Auth Endpoints

### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Get Current User
```http
GET /auth/me
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

---

## Trek Endpoints

### Get All Treks
```http
GET /treks?search=mountain&difficulty=Moderate&region=Himalayas&minPrice=500&maxPrice=2000&featured=true&sort=rating&page=1&limit=12
```

**Query Parameters:**
- `search` - Search term (searches title, description, location)
- `difficulty` - Filter by difficulty (Easy, Moderate, Challenging, Extreme)
- `region` - Filter by region
- `minPrice` - Minimum price
- `maxPrice` - Maximum price
- `featured` - Filter featured treks (true/false)
- `sort` - Sort by (newest, price-low, price-high, rating)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 12)

**Response:**
```json
{
  "success": true,
  "count": 10,
  "total": 50,
  "page": 1,
  "pages": 5,
  "data": [...]
}
```

### Get Featured Treks
```http
GET /treks/featured
```

**Response:**
```json
{
  "success": true,
  "count": 6,
  "data": [...]
}
```

### Get Single Trek
```http
GET /treks/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "trek_id",
    "title": "Everest Base Camp Trek",
    "location": "Nepal",
    "price": 2500,
    "rating": 4.8,
    "numReviews": 45,
    ...
  }
}
```

### Create Trek (Admin Only)
```http
POST /treks
Authorization: Bearer <admin_token>
Content-Type: multipart/form-data

{
  "title": "New Trek",
  "location": "Nepal",
  "region": "Himalayas",
  "description": "Full description",
  "shortDescription": "Short description",
  "price": 1500,
  "difficulty": "Moderate",
  "maxAltitude": 5000,
  "duration": {
    "days": 10,
    "nights": 9
  },
  "featured": true,
  "available": true,
  "images": [File, File, ...]
}
```

### Update Trek (Admin Only)
```http
PUT /treks/:id
Authorization: Bearer <admin_token>
Content-Type: multipart/form-data

{
  "title": "Updated Title",
  "price": 1600,
  ...
}
```

### Delete Trek (Admin Only)
```http
DELETE /treks/:id
Authorization: Bearer <admin_token>
```

---

## Review Endpoints

### Get Trek Reviews
```http
GET /reviews/trek/:trekId
```

**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "_id": "review_id",
      "trek": "trek_id",
      "user": {
        "name": "John Doe",
        "avatar": "url"
      },
      "rating": 5,
      "comment": "Amazing experience!",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### Create Review
```http
POST /reviews
Authorization: Bearer <token>
Content-Type: application/json

{
  "trek": "trek_id",
  "rating": 5,
  "comment": "Amazing experience!"
}
```

### Update Review
```http
PUT /reviews/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "rating": 4,
  "comment": "Updated comment"
}
```

### Delete Review
```http
DELETE /reviews/:id
Authorization: Bearer <token>
```

---

## User Endpoints

### Get User Profile
```http
GET /users/profile
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "wishlist": [...]
  }
}
```

### Update Profile
```http
PUT /users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Updated",
  "email": "newemail@example.com",
  "avatar": "avatar_url"
}
```

### Get Wishlist
```http
GET /users/wishlist
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": [...]
}
```

### Add to Wishlist
```http
POST /users/wishlist/:trekId
Authorization: Bearer <token>
```

### Remove from Wishlist
```http
DELETE /users/wishlist/:trekId
Authorization: Bearer <token>
```

---

## Admin Endpoints

### Get Dashboard Stats
```http
GET /admin/stats
Authorization: Bearer <admin_token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalUsers": 100,
    "totalTreks": 50,
    "totalReviews": 200,
    "featuredTreks": 10,
    "recentTreks": [...],
    "popularTreks": [...],
    "monthlyTreks": [...]
  }
}
```

### Get All Users
```http
GET /admin/users?page=1&limit=20
Authorization: Bearer <admin_token>
```

**Response:**
```json
{
  "success": true,
  "count": 20,
  "total": 100,
  "page": 1,
  "pages": 5,
  "data": [...]
}
```

### Delete User
```http
DELETE /admin/users/:id
Authorization: Bearer <admin_token>
```

### Update User Role
```http
PUT /admin/users/:id/role
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "role": "admin"
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "message": "Error message here"
}
```

**Common Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

---

## Rate Limiting

API endpoints are rate-limited to 100 requests per 15 minutes per IP address.

---

## Notes

- All timestamps are in ISO 8601 format
- Image uploads use Cloudinary (configured via environment variables)
- JWT tokens expire after 7 days (configurable)
- Password must be at least 6 characters
- Reviews are unique per user per trek

