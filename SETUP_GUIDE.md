# ProDash - Complete Setup Guide

## Overview

This guide provides step-by-step instructions to set up and run the complete ProDash full-stack application locally and prepare it for production deployment.

## System Requirements

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher (or pnpm/yarn)
- **MongoDB**: v5.0+ (cloud or local)
- **Git**: Latest version
- **RAM**: Minimum 4GB
- **Storage**: Minimum 2GB free space

## Part 1: Local Development Setup

### Step 1: Clone & Initialize Frontend

```bash
# Clone repository (if applicable)
git clone <your-repo-url>
cd prodash

# Install frontend dependencies
npm install
# or
pnpm install

# Verify installation
npm --version
node --version
```

### Step 2: Frontend Environment Configuration

Create `.env.local` in the root directory:

```bash
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Step 3: Start Frontend Development Server

```bash
# From project root
npm run dev

# Output should show:
# ▲ Next.js 16.0.0
# - Local:        http://localhost:3000
# - Environments: .env.local
```

Visit `http://localhost:3000` in your browser.

### Step 4: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install backend dependencies
npm install

# Verify installation
ls node_modules | head -20
```

### Step 5: Backend Environment Configuration

Create `.env` in `backend/` directory:

```bash
# backend/.env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/prodash
JWT_SECRET=your_development_secret_key_change_in_production
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
API_VERSION=v1
```

**Important**: Change `JWT_SECRET` to a secure random string for production.

### Step 6: Setup MongoDB Locally

#### Option A: Using Homebrew (macOS)

```bash
# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB service
brew services start mongodb-community

# Verify it's running
mongosh
# Type: exit
```

#### Option B: Using Docker

```bash
# Pull MongoDB image
docker pull mongo

# Run MongoDB container
docker run -d -p 27017:27017 --name prodash-db mongo

# Verify connection
docker logs prodash-db
```

#### Option C: MongoDB Atlas (Cloud - Recommended)

1. Visit [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create cluster
4. Create database user (e.g., admin/password)
5. Add current IP to whitelist
6. Get connection string
7. Update `.env`:
   ```
   MONGODB_URI=mongodb+srv://admin:password@cluster.mongodb.net/prodash?retryWrites=true&w=majority
   ```

### Step 7: Initialize Database

```bash
# From backend directory
cd backend

# Connect to MongoDB to create database
mongosh mongodb://localhost:27017/prodash
# Type: exit

# Database is created on first document insert (automatic)
```

### Step 8: Start Backend Server

```bash
# From backend directory
npm run dev

# Output should show:
# [v0] Server running on port 5000
# [v0] MongoDB Connected: localhost
```

### Step 9: Verify Both Servers

- Frontend: `http://localhost:3000` (should show landing page)
- Backend: `http://localhost:5000/health` (should show JSON response)

## Part 2: Testing Functionality

### Test Landing Page

1. Navigate to `http://localhost:3000`
2. Verify:
   - Hero section displays
   - Feature cards visible
   - Navigation links work
   - "Get Started" button redirects to signup

### Test Authentication

1. **Signup as Client**:
   - Click "Get Started" button
   - Select "Client" role
   - Fill form:
     - Name: `Test Client`
     - Email: `client@test.com`
     - Password: `password123`
   - Click "Create Account"
   - Should redirect to `/dashboard/client`

2. **Signup as Admin**:
   - Go to signup page with `?role=owner`
   - Select "Admin" role
   - Fill form:
     - Name: `Test Admin`
     - Email: `admin@test.com`
     - Password: `password123`
   - Should redirect to `/dashboard/owner`

3. **Logout & Login**:
   - Click "Sign Out" button
   - Click "Sign In"
   - Enter credentials
   - Verify login works

### Test Client Dashboard

1. Login as client
2. Verify:
   - Dashboard displays (Welcome message)
   - Stats cards show (Revenue, Projects, etc.)
   - Recent activity section visible
   - Quick actions buttons work

3. Test sidebar:
   - Click menu items (Profile, Notifications, Settings)
   - Verify navigation
   - Mobile: Test drawer menu toggle

### Test Admin Dashboard

1. Login as admin
2. Verify:
   - Admin dashboard displays
   - Stats cards show correct data
   - User table visible with sample data

3. Test navigation:
   - All menu items accessible
   - Users, Analytics links work

### Test Profile Page

1. Click "Profile" in sidebar
2. Verify:
   - Profile form displays
   - Can edit name
   - Changes save
   - Avatar section visible

### Test Notifications

1. Click "Notifications" in sidebar (client only)
2. Verify:
   - Notifications display
   - Can mark as read
   - Can delete notifications
   - Empty state shows when none

## Part 3: API Testing

### Using cURL

```bash
# Health check
curl http://localhost:5000/health

# Signup
curl -X POST http://localhost:5000/api/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "role": "client"
  }'

# Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "role": "client"
  }'

# Get all users (requires valid token and owner role)
curl http://localhost:5000/api/v1/users/all \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Using Postman

1. Download [Postman](https://www.postman.com)
2. Create new collection "ProDash"
3. Add requests for each endpoint
4. Set variables:
   - `base_url`: `http://localhost:5000`
   - `token`: Get from login response

## Part 4: Troubleshooting

### Frontend Won't Start

```bash
# Clear next cache
rm -rf .next

# Clear node_modules
rm -rf node_modules
npm install

# Check Node version
node --version  # Should be v18+

# Run again
npm run dev
```

### Backend Connection Issues

```bash
# Check port 5000 is free
lsof -i :5000
# Kill process if needed: kill -9 <PID>

# Verify MongoDB connection string
echo $MONGODB_URI

# Test MongoDB directly
mongosh $MONGODB_URI
```

### CORS Errors

```bash
# Verify CORS_ORIGIN in backend/.env matches frontend URL
cat backend/.env | grep CORS_ORIGIN

# Should be:
CORS_ORIGIN=http://localhost:3000

# Also check frontend API URL
cat .env.local | grep NEXT_PUBLIC_API_URL

# Should be:
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### JWT Errors

```bash
# Ensure JWT_SECRET is set
cat backend/.env | grep JWT_SECRET

# Should not be empty
# Reset if needed:
JWT_SECRET=$(openssl rand -base64 32)
```

## Part 5: Production Build

### Build Frontend

```bash
# From project root
npm run build

# Start production server
npm start

# Output: Ready on http://localhost:3000
```

### Build Backend

```bash
# From backend directory
npm run build

# Output: dist/ folder created with compiled JavaScript
# Start production: npm start
```

## Part 6: Code Organization

### Frontend File Structure

```
app/
├── page.tsx                 # Landing page
├── layout.tsx              # Root layout
├── globals.css             # Design tokens
├── auth/
│   ├── signin/page.tsx     # Signin page
│   └── signup/page.tsx     # Signup page
├── dashboard/
│   ├── client/page.tsx     # Client dashboard
│   ├── client/profile/     # Profile pages
│   └── owner/page.tsx      # Admin dashboard
├── api/
│   └── auth/               # API routes
└── context/
    └── AuthContext.tsx     # Auth state

components/
├── DashboardSidebar.tsx    # Sidebar component
└── ui/                     # shadcn components
```

### Backend File Structure

```
backend/src/
├── server.ts               # Entry point
├── config/
│   └── database.ts         # MongoDB connection
├── models/
│   ├── User.ts            # User schema
│   ├── Notification.ts    # Notification schema
│   └── Analytics.ts       # Analytics schema
├── routes/
│   ├── auth.ts            # Auth endpoints
│   ├── users.ts           # User endpoints
│   ├── notifications.ts   # Notification endpoints
│   └── analytics.ts       # Analytics endpoints
├── middleware/
│   ├── auth.ts            # JWT middleware
│   └── errorHandler.ts    # Error handling
└── utils/
    ├── jwt.ts             # JWT utilities
    └── errorHandler.ts    # Error classes
```

## Part 7: Key Features Checklist

### Frontend Features
- [ ] Landing page with navigation
- [ ] Signup with role selection
- [ ] Signin with role selection
- [ ] Client dashboard with stats
- [ ] Owner dashboard with user table
- [ ] Responsive sidebar
- [ ] Mobile drawer menu
- [ ] Profile management
- [ ] Notifications page
- [ ] Dark theme
- [ ] Smooth animations

### Backend Features
- [ ] JWT authentication
- [ ] User signup endpoint
- [ ] User login endpoint
- [ ] Get current user endpoint
- [ ] Update profile endpoint
- [ ] Get all users (admin)
- [ ] Delete user (admin)
- [ ] Notifications endpoints
- [ ] Analytics endpoints
- [ ] Error handling
- [ ] CORS protection

### Database Features
- [ ] User model with hashed password
- [ ] Notification model
- [ ] Analytics model
- [ ] Indexes on key fields
- [ ] Proper timestamps

## Part 8: Performance Testing

### Frontend Performance

```bash
# Build and analyze
npm run build

# Check bundle size
npm run analyze  # If configured

# Lighthouse testing
# Open DevTools > Lighthouse > Analyze
```

### Backend Performance

```bash
# Load testing (install autocannon)
npm install -g autocannon

# Test endpoint
autocannon http://localhost:5000/api/v1/analytics/stats
```

## Part 9: Security Checklist

Before deploying to production:

- [ ] Change JWT_SECRET to strong random value
- [ ] Update CORS_ORIGIN to production URL
- [ ] Enable HTTPS (auto with Vercel)
- [ ] Set NODE_ENV=production
- [ ] Remove console.log statements
- [ ] Enable rate limiting
- [ ] Set secure cookie flags
- [ ] Update database credentials
- [ ] Configure firewall rules
- [ ] Set up monitoring/logging

## Part 10: Environment Variables Checklist

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL ✓
```

### Backend (.env)
```
NODE_ENV ✓
PORT ✓
MONGODB_URI ✓
JWT_SECRET ✓
JWT_EXPIRE ✓
CORS_ORIGIN ✓
API_VERSION ✓
```

## Quick Reference Commands

```bash
# Frontend
npm run dev          # Start dev server
npm run build        # Build for production
npm start            # Start production build
npm run lint         # Run linter
npm run type-check   # Check TypeScript

# Backend
cd backend
npm run dev          # Start dev server
npm run build        # Build for production
npm start            # Start production build
npm run seed         # Seed database (if implemented)

# Database
mongosh             # Connect to MongoDB
show dbs            # List databases
use prodash         # Switch to prodash db
db.users.find()     # Query users
```

## Next Steps

1. ✅ Complete local setup using this guide
2. ✅ Test all features
3. ✅ Review security checklist
4. ✅ Build for production
5. ✅ Follow deployment guide (DEPLOYMENT.md)
6. ✅ Setup monitoring
7. ✅ Configure CI/CD

## Support & Debugging

**For issues**:
1. Check error message carefully
2. Review troubleshooting section
3. Check console/terminal output
4. Verify all environment variables
5. Check network tab in DevTools
6. Review API response in backend logs

**Useful logs**:
- Frontend: Browser console (F12)
- Backend: Terminal where `npm run dev` runs
- Database: MongoDB logs

See `DEPLOYMENT.md` and `README.md` for more information.

---

You're now ready to develop and deploy ProDash!
