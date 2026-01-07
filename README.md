# 🎓 NISH E SERVICE - Intern Management System

A complete MERN stack application for managing interns with certificate generation, photo uploads, and public verification.

## 🌟 Features

### Admin Panel
- ✅ Secure email & password authentication (JWT)
- ✅ Dashboard with statistics
- ✅ Intern management (Add/Edit/Delete/View)
- ✅ Photo upload to Cloudinary
- ✅ Agreement PDF upload (Terms & Conditions)
- ✅ Automatic certificate generation
- ✅ Certificate download

### Public Features
- ✅ Certificate verification by Registration ID
- ✅ Recently verified certificates display

## 🛠️ Tech Stack

**Frontend:**
- React 18
- React Router DOM
- Tailwind CSS
- Axios
- React Hot Toast
- Lucide React Icons

**Backend:**
- Node.js + Express
- MongoDB Atlas (Cloud Database)
- JWT Authentication
- Cloudinary (File Storage)
- PDFKit (Certificate Generation)
- Bcrypt (Password Hashing)

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- Cloudinary account

### Backend Setup
```bash
cd backend
npm install
```

Create `.env` file:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
JWT_SECRET=your_jwt_secret
```

Start backend:
```bash
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 🔐 Default Admin Credentials

**Email:** patilkunnu624@gmail.com  
**Password:** KunalA321

## 📁 Project Structure

```
intern-management/
├── backend/
│   ├── config/
│   │   └── cloudinary.js       # Cloudinary configuration
│   ├── middleware/
│   │   └── auth.js             # JWT authentication middleware
│   ├── models/
│   │   ├── Admin.js            # Admin schema
│   │   └── Intern.js           # Intern schema
│   ├── routes/
│   │   ├── authRoutes.js       # Authentication routes
│   │   └── internRoutes.js     # Intern CRUD routes
│   ├── utils/
│   │   └── certificateGenerator.js  # PDF certificate generator
│   ├── server.js               # Express server
│   └── .env                    # Environment variables
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Dashboard.jsx        # Admin dashboard
    │   │   ├── Header.jsx           # App header
    │   │   ├── InternForm.jsx       # Add/Edit intern form
    │   │   ├── InternList.jsx       # Interns table view
    │   │   ├── Login.jsx            # Admin login
    │   │   ├── ProtectedRoute.jsx   # Route protection
    │   │   ├── Sidebar.jsx          # Navigation sidebar
    │   │   └── VerifyIntern.jsx     # Public verification
    │   ├── App.jsx                  # Main app component
    │   └── index.css                # Tailwind + Custom styles
    └── package.json
```

## 🚀 Deployment

### Backend Deployment (Render/Heroku)
1. Push code to GitHub
2. Connect to Render/Heroku
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel/Netlify)
1. Update API URL in frontend
2. Build: `npm run build`
3. Deploy build folder

## 📝 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get current admin

### Interns
- `GET /api/interns` - Get all interns
- `GET /api/interns/:id` - Get single intern
- `POST /api/interns` - Create intern (with photo)
- `PUT /api/interns/:id` - Update intern
- `DELETE /api/interns/:id` - Delete intern
- `POST /api/interns/:id/upload-agreement` - Upload agreement PDF
- `POST /api/interns/:id/generate-certificate` - Generate certificate

### Public
- `GET /api/interns/public/verify/:registerId` - Verify certificate
- `GET /api/interns/public/verified` - Get recently verified

## 📄 License

© 2026 NISH E SERVICE. All rights reserved.

## 👨‍💻 Developer

Built with ❤️ for efficient intern management
