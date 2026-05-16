# ProDash - Deployment Guide

A complete full-stack SaaS platform with role-based authentication and responsive dashboards.

## Project Structure

```
prodash/
├── frontend/               # Next.js 16 Application
│   ├── app/               # App Router
│   │   ├── page.tsx       # Landing Page
│   │   ├── auth/          # Auth Pages (signup, signin)
│   │   ├── dashboard/     # Client & Owner Dashboards
│   │   ├── api/           # Next.js API Routes (proxies to backend)
│   │   └── context/       # React Context for Auth
│   ├── components/        # Reusable Components
│   ├── globals.css        # Dark theme design tokens
│   └── tailwind.config.ts # Tailwind Configuration
├── backend/               # Express.js Server
│   ├── src/
│   │   ├── server.ts      # Main Express app
│   │   ├── config/        # Database config
│   │   ├── models/        # MongoDB models (User, Notification, Analytics)
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Auth, error handlers
│   │   └── utils/         # JWT, error handlers
│   ├── .env.example       # Environment template
│   └── package.json
├── DEPLOYMENT.md          # This file
└── package.json           # Frontend package.json
```

## Technology Stack

### Frontend
- **Framework**: Next.js 16 with App Router
- **UI Library**: shadcn/ui + Tailwind CSS
- **Styling**: Dark theme with premium design tokens
- **State Management**: React Context (Auth)
- **Authentication**: JWT with httpOnly cookies

### Backend
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT + bcryptjs
- **Validation**: express-validator
- **Security**: Helmet, CORS, httpOnly cookies

## Local Development Setup

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- npm or pnpm

### Frontend Setup

1. **Install dependencies**:
   ```bash
   npm install
   # or
   pnpm install
   ```

2. **Create `.env.local`**:
   ```bash
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

   Access at `http://localhost:3000`

### Backend Setup

1. **Navigate to backend**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create `.env`** (copy from `.env.example`):
   ```bash
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/prodash
   JWT_SECRET=your_secret_key_change_in_production
   CORS_ORIGIN=http://localhost:3000
   ```

4. **Run development server**:
   ```bash
   npm run dev
   ```

   Server runs on `http://localhost:5000`

## Database Setup

### Using MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a cluster
4. Create a database user with password
5. Get connection string
6. Replace in `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/prodash?retryWrites=true&w=majority
   ```

### Using Local MongoDB

1. Install MongoDB Community Edition
2. Start MongoDB service:
   ```bash
   # macOS
   brew services start mongodb-community
   
   # Windows/Linux - follow official MongoDB docs
   ```

3. Set in `.env`:
   ```
   MONGODB_URI=mongodb://localhost:27017/prodash
   ```

## API Endpoints

### Authentication
- `POST /api/v1/auth/signup` - Register new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user
- `POST /api/v1/auth/logout` - Logout user

### Users
- `GET /api/v1/users/all` - Get all users (owner only)
- `PATCH /api/v1/users/profile` - Update profile
- `GET /api/v1/users/:id` - Get user by ID (owner only)
- `DELETE /api/v1/users/:id` - Delete user (owner only)

### Notifications
- `GET /api/v1/notifications` - Get user notifications
- `POST /api/v1/notifications` - Create notification
- `PATCH /api/v1/notifications/:id/read` - Mark as read
- `DELETE /api/v1/notifications/:id` - Delete notification

### Analytics
- `GET /api/v1/analytics/stats` - Get owner dashboard stats
- `GET /api/v1/analytics/client/stats` - Get client dashboard stats
- `POST /api/v1/analytics/update` - Update analytics (owner only)

## Production Deployment

### Frontend Deployment (Vercel)

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**:
   - Go to [Vercel](https://vercel.com)
   - Connect your GitHub repository
   - Set environment variables:
     ```
     NEXT_PUBLIC_API_URL=https://your-backend-url.com
     ```
   - Deploy

### Backend Deployment (Railway, Render, or AWS)

#### Option 1: Railway
1. Go to [Railway](https://railway.app)
2. Create new project
3. Connect GitHub
4. Add MongoDB add-on
5. Set environment variables
6. Deploy

#### Option 2: Render
1. Go to [Render](https://render.com)
2. Create new Web Service
3. Connect GitHub
4. Use `backend` as root directory
5. Build command: `npm install && npm run build`
6. Start command: `npm start`
7. Add MongoDB service or use Atlas
8. Set environment variables
9. Deploy

#### Option 3: AWS Elastic Beanstalk
1. Create EB application
2. Deploy with:
   ```bash
   eb create prodash-api
   eb deploy
   ```
3. Set environment variables in EB console
4. Configure RDS for MongoDB Atlas

### Environment Variables

**Backend (.env)**
```
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/prodash
JWT_SECRET=your_very_secure_secret_key_min_32_chars
JWT_EXPIRE=7d
CORS_ORIGIN=https://your-frontend-domain.com
```

**Frontend (.env.local)**
```
NEXT_PUBLIC_API_URL=https://your-backend-url.com
```

## Testing

### Test Account Credentials

**Client Account**:
- Email: `client@example.com`
- Password: `password123`
- Role: Client

**Admin Account**:
- Email: `admin@example.com`
- Password: `password123`
- Role: Owner

### Features to Test

1. **Landing Page**
   - Responsive design on mobile/tablet/desktop
   - Navigation links working
   - CTA buttons directing to signup

2. **Authentication**
   - Signup with validation
   - Login with role selection
   - Token persistence
   - Logout functionality

3. **Dashboards**
   - Client dashboard with stats
   - Owner dashboard with user management
   - Sidebar navigation responsive
   - Mobile drawer menu

4. **Profile Management**
   - View profile information
   - Update name/avatar
   - Delete account option

5. **Notifications**
   - View all notifications
   - Mark as read
   - Delete notifications

6. **Dark Mode**
   - Smooth transitions
   - Consistent theming across app

## Security Checklist

- [x] JWT with httpOnly cookies
- [x] Password hashing with bcryptjs
- [x] CORS configured
- [x] Helmet security headers
- [x] Role-based access control
- [x] Request validation
- [x] SQL injection prevention (MongoDB)
- [x] XSS protection
- [ ] Rate limiting (implement express-rate-limit)
- [ ] HTTPS enforcement (auto with Vercel/Railway)
- [ ] Environment variables management
- [ ] Sensitive data logging prevention

## Monitoring & Logging

### Frontend
- Use Vercel Analytics
- Monitor Core Web Vitals
- Track client errors with Sentry (optional)

### Backend
- Morgan for request logging
- Console.log for debugging
- Set up error tracking with Sentry (optional)
- Monitor database performance

## Troubleshooting

### Common Issues

**CORS Error**
- Ensure `CORS_ORIGIN` in backend matches frontend URL
- Check cookie settings (sameSite, secure flags)

**MongoDB Connection Failed**
- Verify connection string in `.env`
- Check IP whitelist in MongoDB Atlas
- Ensure database user has correct permissions

**Authentication Not Working**
- Check JWT_SECRET is set
- Verify token is being stored in cookies
- Check backend auth middleware is protecting routes

**Build Errors**
- Clear `.next` and `node_modules`
- Run `npm install` again
- Check TypeScript errors with `npm run type-check`

## Performance Optimization

### Frontend
- Image optimization (Next.js Image)
- Code splitting with dynamic imports
- CSS purging with Tailwind
- Font optimization (Geist from Next.js)

### Backend
- Database indexing on frequently queried fields
- Connection pooling with Mongoose
- Caching with Redis (optional)
- API response compression

## Maintenance

### Regular Tasks
- Monitor error logs
- Update dependencies monthly
- Review security advisories
- Backup MongoDB data
- Test disaster recovery

### Scaling Considerations
- Load balancing for backend
- Database read replicas
- CDN for static assets
- Horizontal scaling with Kubernetes

## Support & Documentation

- **API Docs**: Available at `/health` endpoint
- **Code Examples**: See routes for implementation patterns
- **Next.js Docs**: https://nextjs.org/docs
- **Express Docs**: https://expressjs.com/
- **MongoDB Docs**: https://docs.mongodb.com/

## License

MIT

---

Built with Next.js, Express, MongoDB, and Tailwind CSS
