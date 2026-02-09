# 🏔️ Trekking Adventure - Premium MERN Stack Platform

A visually stunning, premium trekking adventure platform built with the MERN stack. This is designed to look like a modern startup product with smooth animations and premium design.

## ✨ Features

### Frontend
- **Premium UI/UX Design**
  - Clean light theme with red accent color
  - Smooth animations using Framer Motion
  - Fully responsive design

- **Public Pages**
  - Full-screen hero section with dynamic video/image
  - Featured treks showcase
  - Why Choose Us section
  - Testimonials carousel
  - About page with company story
  - Contact page with EmailJS integration
  - Blog system

- **Trek Features**
  - Browse all treks with category filtering (Corporate/Weekend)
  - Region-based filtering in dropdown menu
  - Detailed trek pages with image gallery
  - Itinerary timeline
  - Reviews and ratings display
  - Booking inquiry form

- **Admin Dashboard**
  - Statistics overview with charts
  - Trek management (CRUD)
  - Review moderation
  - Booking management with Excel export
  - Blog management
  - Site settings (hero, contact info, etc.)

### Backend
- **RESTful API** with Express.js
- **MongoDB** database with Mongoose
- **JWT Authentication** for admin
- **File Upload** with Cloudinary
- **Rate Limiting** for API protection
- **Auto-reconnect** for MongoDB stability
- **Error Handling** middleware

## 🛠️ Tech Stack

### Frontend
- React 18 (Vite)
- Tailwind CSS (Custom Theme)
- Framer Motion (Animations)
- React Router (Navigation)
- Axios (API Calls)
- React Hot Toast (Notifications)
- Recharts (Admin Charts)
- EmailJS (Contact Form)

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT + Bcrypt
- Cloudinary
- ExcelJS (Export)

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Cloudinary account (for image uploads)

### Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/trekking_adventure
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=365d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=http://localhost:5173
```

Start the server:
```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
```

Create `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Start the development server:
```bash
npm run dev
```

## 🔑 Admin Credentials

Default admin account (auto-created):
- Email: `midnight@trekking.com`
- Password: `midnight-trekkers`

Access admin panel at: `/admin/login`

## 📁 Project Structure

```
trekking_project/
├── backend/
│   ├── controllers/     # Route controllers
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── scripts/         # Seed scripts
│   └── server.js        # Entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React Context
│   │   ├── utils/       # Utility functions
│   │   └── App.jsx      # Main app component
│   └── package.json
│
└── README.md
```

## 🚀 API Endpoints

### Treks
- `GET /api/treks` - Get all treks (with filters)
- `GET /api/treks/featured` - Get featured treks
- `GET /api/treks/regions` - Get regions for dropdown
- `GET /api/treks/:id` - Get single trek
- `POST /api/treks` - Create trek (Admin)
- `PUT /api/treks/:id` - Update trek (Admin)
- `DELETE /api/treks/:id` - Delete trek (Admin)

### Reviews
- `GET /api/reviews/trek/:trekId` - Get trek reviews
- `POST /api/reviews` - Create review
- `DELETE /api/reviews/:id` - Delete review (Admin)

### Bookings
- `POST /api/bookings` - Create booking inquiry
- `GET /api/bookings` - Get all bookings (Admin)
- `PUT /api/bookings/:id/status` - Update status (Admin)
- `GET /api/bookings/export` - Export to Excel (Admin)

### Blogs
- `GET /api/blogs` - Get all blogs
- `GET /api/blogs/:id` - Get single blog
- `POST /api/blogs` - Create blog (Admin)
- `PUT /api/blogs/:id` - Update blog (Admin)
- `DELETE /api/blogs/:id` - Delete blog (Admin)

### Admin
- `POST /api/admin/auth/login` - Admin login
- `GET /api/admin/auth/me` - Get current admin
- `GET /api/admin/stats` - Dashboard statistics

### Settings
- `GET /api/settings` - Get site settings
- `PUT /api/settings` - Update settings (Admin)

## 🎨 Design Features

- **Color Palette:**
  - Primary Red: #E53935
  - Clean White backgrounds
  - Dark text on light surfaces

- **Typography:**
  - Poppins (Display/Headings)
  - Inter (Body text)

- **Effects:**
  - Smooth fade-in animations
  - Hover transitions
  - Gradient overlays

## 🚢 Deployment

### Backend (Render/Railway)
1. Set environment variables
2. Update `FRONTEND_URL` to your domain
3. Deploy

### Frontend (Vercel/Netlify)
1. Build: `npm run build`
2. Deploy the `dist` folder
3. Set `VITE_API_URL` to your backend URL

## 📝 License

MIT License

---

Built with ❤️ using the MERN stack
