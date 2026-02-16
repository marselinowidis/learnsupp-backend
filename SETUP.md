# Learning Support Platform - Setup Guide

This is a full-stack Learning Support Platform built with Next.js 16 (Frontend), Node.js/Express (Backend), and MongoDB (Database).

## Project Structure

```
project-root/
├── models/ # MongoDB schemas
├── routes/ # API endpoints
├── middleware/ # Auth middleware
└── server.js/ # Express server
```

## Prerequisites

- Node.js 18+ and npm/pnpm
- MongoDB (local or MongoDB Atlas)

## Setup Instructions

### 1. Backend Setup

Install dependencies:
```bash
npm install
```

Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

Update the `.env` file with your MongoDB connection string and JWT secret:
```
MONGODB_URI=mongodb://localhost:27017/learning-platform
JWT_SECRET=your_super_secret_jwt_key_change_this
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

Seed the database with sample courses:
```bash
npm run seed
```

Start the backend server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)
- `POST /api/auth/logout` - Logout user

### Courses
- `GET /api/courses` - Get all courses with filters
  - Query params: `search`, `category`, `deliveryMode`
- `GET /api/courses/:id` - Get course details
- `GET /api/courses/:courseId/lessons` - Get course lessons
- `POST /api/courses/:courseId/enroll` - Enroll in course (protected)
- `GET /api/courses/user/enrolled` - Get user's enrolled courses (protected)

## Database Schema

### Users Collection
```javascript
{
  email: String (unique),
  password: String (hashed),
  fullName: String,
  enrolledCourses: [ObjectId],
  createdAt: Date,
  updatedAt: Date
}
```

### Courses Collection
```javascript
{
  title: String,
  description: String,
  instructor: String,
  price: Number,
  currency: String,
  category: String,
  deliveryMode: String,
  language: String,
  duration: Number,
  rating: Number,
  reviews: Number,
  image: String,
  enrollmentCount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Lessons Collection
```javascript
{
  courseId: ObjectId,
  title: String,
  description: String,
  order: Number,
  version: Number,
  modifiedBy: String,
  modifiedDate: Date,
  content: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Enrollments Collection
```javascript
{
  userId: ObjectId,
  courseId: ObjectId,
  progress: Number,
  enrollmentDate: Date,
  completionDate: Date,
  status: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally or you have a valid Atlas connection string
- Check the MONGODB_URI in your `.env` file

### API Connection Error from Frontend
- Ensure backend is running on port 5000
- Check NEXT_PUBLIC_API_URL in `.env.local`
- Verify CORS is properly configured in the backend

### Authentication Issues
- Clear browser cookies and try logging in again
- Check that JWT_SECRET is set in the backend `.env`
- Verify tokens are being stored in httpOnly cookies

## Deployment

### Deploy Backend to Render/Railway/Heroku
1. Push code to GitHub
2. Connect repository to hosting platform
3. Set environment variables (MONGODB_URI, JWT_SECRET, etc.)
4. Deploy

### Deploy Frontend to Vercel
1. Connect your GitHub repository to Vercel
2. Set `NEXT_PUBLIC_API_URL` environment variable to your backend URL
3. Deploy

## Future Enhancements

- User profile page and settings
- Course ratings and reviews
- Certificate of completion
- Video hosting integration
- Payment processing for paid courses
- Email notifications
- Progress tracking and analytics
- Admin dashboard for course management
- Advanced course search with faceted filters

## Support

For issues or questions, please check the console logs and ensure all dependencies are properly installed.
