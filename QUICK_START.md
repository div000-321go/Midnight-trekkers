# Quick Start Guide

Get your Trekking Adventure platform up and running in minutes!

## Prerequisites

- Node.js 16+ installed
- MongoDB installed and running (or MongoDB Atlas account)
- Cloudinary account (free tier works)

## Step 1: Clone and Setup

```bash
# Navigate to project directory
cd trekking_project
```

## Step 2: Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your credentials:
# - MongoDB connection string
# - JWT secret (any random string)
# - Cloudinary credentials
```

**Example .env:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/trekking_adventure
JWT_SECRET=your_random_secret_key_here
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=http://localhost:5173
```

```bash
# Start backend server
npm run dev

# (Optional) Seed database with sample data
npm run seed
```

Backend will run on `http://localhost:5000`

## Step 3: Frontend Setup

Open a new terminal:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will run on `http://localhost:5173`

## Step 4: Access the Application

1. Open browser: `http://localhost:5173`
2. Register a new account or use demo credentials:
   - **Admin:** admin@trekking.com / admin123
   - **User:** user@trekking.com / user123

## Step 5: Explore Features

### As Regular User:
- Browse treks on homepage
- Filter and search treks
- View trek details
- Add treks to wishlist
- Leave reviews
- Update profile

### As Admin:
- Access admin dashboard at `/admin`
- View statistics and charts
- Manage treks (create, edit, delete)
- Manage users
- Update user roles

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running: `mongod` or check MongoDB Atlas connection string

### Port Already in Use
- Change PORT in backend/.env
- Update FRONTEND_URL accordingly

### Cloudinary Upload Fails
- Verify Cloudinary credentials in .env
- Check Cloudinary dashboard for API limits

### CORS Errors
- Ensure FRONTEND_URL in backend/.env matches your frontend URL
- Check that backend is running

## Next Steps

- Customize colors in `frontend/tailwind.config.js`
- Add more treks via admin panel
- Configure production environment variables
- Deploy to hosting platform

## Need Help?

Check the main README.md for detailed documentation and API_DOCUMENTATION.md for API reference.

Happy Trekking! 🏔️

