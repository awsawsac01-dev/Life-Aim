# ProDash - Quick Start Guide

## Start Here (5 minutes)

### Step 1: Frontend Setup
```bash
npm install
echo "NEXT_PUBLIC_API_URL=http://localhost:5000" > .env.local
npm run dev
# Opens http://localhost:3000
```

### Step 2: Backend Setup (in new terminal)
```bash
cd backend
npm install
cp .env.example .env
# Edit .env - set MongoDB URI
npm run dev
# Runs on http://localhost:5000
```

### Step 3: MongoDB
Choose one:

**Local** (macOS):
```bash
brew services start mongodb-community
```

**Cloud** (MongoDB Atlas):
1. Create account at mongodb.com/cloud/atlas
2. Create cluster and get connection string
3. Paste into `backend/.env`

## Test the App

1. Visit http://localhost:3000
2. Click "Get Started"
3. Sign up as Client or Admin
4. Explore dashboards

### Test Accounts (after signup)
```
Email: test@example.com
Password: password123
Role: Client or Owner
```

## Common Commands

### Frontend
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm start            # Run production build
npm run lint         # Check code quality
npm run type-check   # Check TypeScript
```

### Backend
```bash
cd backend
npm run dev          # Start dev server
npm run build        # Build for production
npm start            # Run production build
```

## Troubleshooting Quick Fixes

### Port 3000/5000 already in use
```bash
# Kill the process
lsof -ti:3000 | xargs kill -9
lsof -ti:5000 | xargs kill -9
```

### MongoDB connection error
```bash
# Check if MongoDB is running
mongosh

# If using Docker
docker run -d -p 27017:27017 mongo

# Check connection string in backend/.env
MONGODB_URI=mongodb://localhost:27017/prodash
```

### CORS errors
```bash
# Verify URLs match:
# Frontend .env.local:
NEXT_PUBLIC_API_URL=http://localhost:5000

# Backend .env:
CORS_ORIGIN=http://localhost:3000
PORT=5000
```

### Can't sign up
```bash
# Check backend is running on port 5000
curl http://localhost:5000/health

# Check database is connected
# Look at backend terminal output for MongoDB logs
```

## Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Backend (.env)
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/prodash
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
API_VERSION=v1
```

## Key Features to Try

### Landing Page
- Hero section with animations
- Feature cards
- Call-to-action buttons

### Authentication
- Signup with role selection (Client/Admin)
- Login with validation
- Logout with session clearing

### Client Dashboard
- Statistics cards
- Recent activity feed
- Quick action buttons
- Profile page
- Notifications page

### Admin Dashboard
- Platform statistics
- User management table
- Analytics overview
- Admin-only features

### Responsive Design
- Test on mobile (DevTools)
- Test on tablet
- Test sidebar drawer
- Test all touch interactions

## API Endpoints (Quick Reference)

```bash
# Test endpoints
curl http://localhost:5000/health

# Signup
curl -X POST http://localhost:5000/api/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"pass123","role":"client"}'

# Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"pass123","role":"client"}'
```

## Full Documentation

- **README.md** - Complete project overview
- **SETUP_GUIDE.md** - Detailed setup instructions
- **DEPLOYMENT.md** - Production deployment guide
- **PROJECT_SUMMARY.md** - Full feature list

## Deploy to Production

### Frontend to Vercel
```bash
git push origin main
# Vercel auto-deploys from GitHub
# Set env var: NEXT_PUBLIC_API_URL=<your-backend-url>
```

### Backend to Railway
1. Connect GitHub repository
2. Railway auto-builds and deploys
3. Set env vars in Railway dashboard
4. Add MongoDB add-on

See DEPLOYMENT.md for detailed steps.

## File Structure

```
frontend/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Landing page
│   ├── auth/              # Auth pages
│   ├── dashboard/         # Dashboard pages
│   ├── api/               # API routes
│   └── context/           # Auth context
└── components/            # Reusable components

backend/
└── src/
    ├── server.ts          # Main Express app
    ├── models/            # MongoDB models
    ├── routes/            # API routes
    ├── middleware/        # Auth & errors
    └── utils/             # Helper functions
```

## Getting Help

1. **Check logs**
   - Frontend: Browser console (F12)
   - Backend: Terminal output

2. **Verify setup**
   - Both servers running?
   - `.env` files created?
   - MongoDB connected?
   - Ports not blocked?

3. **Read documentation**
   - See SETUP_GUIDE.md for detailed help
   - See DEPLOYMENT.md for production issues

## Next Steps

After running locally:

1. ✅ Explore the code
2. ✅ Test all features
3. ✅ Make custom changes
4. ✅ Deploy to production (see DEPLOYMENT.md)
5. ✅ Monitor and maintain

---

**Ready to develop!** Start the servers and visit http://localhost:3000

Need help? Check SETUP_GUIDE.md for detailed instructions.
