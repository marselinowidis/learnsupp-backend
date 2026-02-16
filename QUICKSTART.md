# Learning Support Platform - Quick Start Guide

Get the Learning Support Platform up and running in 5 minutes!

## Prerequisites

Make sure you have installed:
- Node.js 18+ (download from nodejs.org)
- MongoDB (local installation or MongoDB Atlas account)
- A terminal/command prompt

## Step 1: Backend Setup (5 minutes)

### 1.1 Install Dependencies
```bash
npm install
```

### 1.2 Create Environment File
Create a file named `.env` in the `backend` folder with:
```
MONGODB_URI=mongodb://localhost:27017/learning-platform
JWT_SECRET=your_super_secret_key_12345
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

Replace the MONGODB_URI with your connection string from MongoDB Atlas.

### 1.3 Seed Database with Sample Data
```bash
npm run seed
```

You should see: `Learnsupp Database seeded successfully!`

### 1.4 Start Backend Server
```bash
npm run dev
```

You should see: `Learnsupp Server running on port 5000`

**Keep this terminal running!** Open a new terminal for the frontend.

## File Structure Overview

```
project-root/
├── models/ # MongoDB schemas
├── routes/ # API endpoints
├── middleware/ # Auth middleware
├── server.js/ # Express server
│
└── SETUP.md # Detailed setup guide
```

## Common Issues & Solutions

### Port Already in Use
**Problem:** Port 5000 or 3000 is already in use

**Solution:**
- Change the PORT in `backend/.env` to another port (e.g., 5001)
- Update NEXT_PUBLIC_API_URL accordingly

### MongoDB Connection Error
**Problem:** Cannot connect to MongoDB

**Solution:**
- For local MongoDB: Ensure MongoDB service is running
  - On Windows: Run MongoDB from Program Files or use `mongod` command
  - On Mac: `brew services start mongodb-community`
  - On Linux: `sudo systemctl start mongod`
- For MongoDB Atlas: Check connection string and IP whitelist

### CORS Errors
**Problem:** Frontend can't reach backend

**Solution:**
- Verify backend is running on port 5000
- Check NEXT_PUBLIC_API_URL in `.env.local` matches backend URL
- Verify CLIENT_URL in backend `.env` matches frontend URL

### Module Not Found Errors
**Problem:** Dependencies not installed

**Solution:**
```bash
# Frontend
pnpm install

# Backend
cd backend && npm install
```

## Next Steps

1. **Customize Courses**: Edit sample data in `backend/scripts/seed.js`
2. **Add More Features**: Implement progress tracking, ratings, etc.
3. **Deploy**: See SETUP.md for deployment instructions
4. **Styling**: Modify colors and styles in components

## Architecture Overview

**Frontend → Backend Flow:**
1. User interacts with React component
2. Component calls API via axios client
3. API client sends request to backend
4. Backend validates JWT token
5. MongoDB query executes
6. Response sent back to frontend
7. Component updates with new data

**Authentication Flow:**
1. User registers/logs in
2. Backend creates JWT token
3. Token stored in httpOnly cookie
4. Cookie automatically sent with requests
5. Backend verifies token on protected routes

## Resources

- Next.js Docs: https://nextjs.org/docs
- Express Docs: https://expressjs.com
- MongoDB Docs: https://docs.mongodb.com
- Mongoose Docs: https://mongoosejs.com

## Support

For detailed setup instructions, see `SETUP.md`

**Happy learning! 🚀**
