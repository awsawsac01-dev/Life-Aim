# ProDash - Modern SaaS Platform

A premium, fully responsive full-stack SaaS platform with role-based authentication, interactive dashboards, and modern UI/UX. Built with Next.js 16, Express.js, MongoDB, and Tailwind CSS.

## Features

### 🎨 Frontend Features
- **Landing Page**: Premium hero section with feature highlights
- **Authentication**: Separate client and admin signup/signin flows
- **Role-Based Access**: Different dashboards for clients and admins
- **Responsive Design**: Mobile-first approach with smooth animations
- **Dark Theme**: Modern dark mode with premium color palette
- **Client Dashboard**:
  - Statistics cards showing revenue, projects, team members
  - Recent activity timeline
  - Quick action buttons
- **Admin Dashboard**:
  - User management with detailed analytics
  - Platform statistics (total users, sessions, revenue, growth)
  - User table with actions
- **Profile Management**: Update name, avatar, view account details
- **Notifications**: View, mark as read, delete notifications
- **Sidebar Navigation**: Responsive collapsible menu with mobile drawer

### 🔐 Security Features
- JWT authentication with httpOnly cookies
- Password hashing with bcryptjs
- CORS protection
- Role-based access control
- Request validation and sanitization
- Helmet security headers

### 📊 API Features
- RESTful API architecture
- 15+ endpoints covering auth, users, notifications, analytics
- Error handling and validation
- Request logging with Morgan

## Tech Stack

### Frontend
```
Next.js 16 (React 19.2)
├── Tailwind CSS
├── shadcn/ui
├── React Context API
├── Lucide Icons
└── TypeScript
```

### Backend
```
Express.js
├── MongoDB + Mongoose
├── JWT Authentication
├── express-validator
├── Helmet & CORS
└── TypeScript
```

### Deployment
- Frontend: Vercel
- Backend: Railway/Render/AWS
- Database: MongoDB Atlas
- Environment: Node.js 18+

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (Atlas or local)
- Git

### Frontend Setup

```bash
# Install dependencies
npm install

# Create .env.local
echo 'NEXT_PUBLIC_API_URL=http://localhost:5000' > .env.local

# Run development server
npm run dev
```

Visit `http://localhost:3000`

### Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with your MongoDB URI
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/prodash
# JWT_SECRET=your_secret_key

# Run development server
npm run dev
```

Backend runs on `http://localhost:5000`

## Project Structure

```
prodash/
├── app/
│   ├── page.tsx                 # Landing page
│   ├── layout.tsx               # Root layout
│   ├── globals.css              # Design tokens
│   ├── api/                     # Next.js API routes
│   │   └── auth/                # Authentication endpoints
│   ├── auth/                    # Auth pages
│   │   ├── signin/
│   │   └── signup/
│   ├── dashboard/               # Dashboard pages
│   │   ├── client/
│   │   │   ├── page.tsx
│   │   │   ├── profile/
│   │   │   ├── notifications/
│   │   │   └── settings/
│   │   └── owner/
│   │       ├── page.tsx
│   │       ├── users/
│   │       ├── analytics/
│   │       ├── profile/
│   │       └── settings/
│   └── context/                 # React Context
│       └── AuthContext.tsx
├── components/
│   ├── DashboardSidebar.tsx     # Responsive sidebar
│   └── ui/                      # shadcn components
├── backend/                     # Express server
│   ├── src/
│   │   ├── server.ts
│   │   ├── config/database.ts
│   │   ├── models/              # MongoDB models
│   │   ├── routes/              # API routes
│   │   ├── middleware/          # Auth & error
│   │   └── utils/               # JWT, helpers
│   └── package.json
├── public/                      # Static assets
├── package.json
└── DEPLOYMENT.md               # Deployment guide
```

## Authentication Flow

### User Registration (Signup)
1. User selects role (Client or Admin)
2. Fills signup form (name, email, password)
3. Password validated and hashed
4. User created in MongoDB
5. JWT token generated and stored in httpOnly cookie
6. Redirected to respective dashboard

### User Login (Signin)
1. User selects role (Client or Admin)
2. Enters email and password
3. Credentials validated
4. JWT token generated
5. Token stored in httpOnly cookie
6. Redirected to dashboard

### Protected Routes
- All dashboard routes require valid JWT token
- Middleware validates token on each request
- Role-based access control enforced
- Unauthorized requests return 401/403

## API Documentation

### Base URL
```
http://localhost:5000/api/v1
```

### Authentication Endpoints

**POST** `/auth/signup`
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "client"
}
```

**POST** `/auth/login`
```json
{
  "email": "john@example.com",
  "password": "password123",
  "role": "client"
}
```

**GET** `/auth/me`
- Requires: Authorization header with JWT token
- Returns: Current authenticated user

**POST** `/auth/logout`
- Clears authentication session

### User Endpoints

**GET** `/users/all` (Owner only)
- Returns: All users in the system

**PATCH** `/users/profile`
- Requires: Valid JWT token
- Updates: User profile (name, avatar)

**GET** `/users/:id` (Owner only)
- Returns: Specific user details

**DELETE** `/users/:id` (Owner only)
- Deletes: User and associated data

### Notification Endpoints

**GET** `/notifications`
- Returns: User's notifications

**POST** `/notifications`
- Creates: New notification

**PATCH** `/notifications/:id/read`
- Marks: Notification as read

**DELETE** `/notifications/:id`
- Removes: Notification

### Analytics Endpoints

**GET** `/analytics/stats` (Owner only)
- Returns: Platform statistics

**GET** `/analytics/client/stats` (Client)
- Returns: Client dashboard stats

**POST** `/analytics/update` (Owner only)
- Updates: Analytics data

## Database Schema

### User Model
```typescript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: "client" | "owner",
  avatar?: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Notification Model
```typescript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  title: String,
  message: String,
  type: "success" | "warning" | "error" | "info",
  read: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Analytics Model
```typescript
{
  _id: ObjectId,
  totalUsers: Number,
  activeSessions: Number,
  totalRevenue: Number,
  growthRate: Number,
  lastUpdated: Date,
  createdAt: Date
}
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
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/prodash
JWT_SECRET=your_secret_key_min_32_characters
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
API_VERSION=v1
```

## Key Components

### DashboardSidebar
Responsive sidebar component with:
- Navigation menu
- Mobile drawer
- Logout button
- Active route highlighting
- Smooth animations

### AuthContext
React Context for authentication:
- User state management
- Login/signup/logout functions
- Profile update
- Session persistence

### Design Tokens
Premium dark theme with:
- Primary color: Purple (#7c3aed)
- Accent color: Cyan (#06b6d4)
- Background: Deep blue (#0f172a)
- Smooth color transitions

## Running Tests

```bash
# Frontend tests
npm run test

# Backend tests
cd backend
npm run test
```

## Performance

### Frontend Optimization
- Next.js Image optimization
- Code splitting with dynamic imports
- CSS purging with Tailwind
- Optimized font loading

### Backend Optimization
- Database indexing
- Connection pooling
- Request compression
- Error handling

## Security Best Practices

✅ **Implemented**
- JWT with httpOnly cookies
- Password hashing (bcryptjs)
- CORS protection
- Helmet security headers
- Input validation
- SQL injection prevention

📋 **Todo (For Production)**
- Rate limiting
- HTTPS enforcement
- CSRF protection
- Content Security Policy
- Input sanitization middleware

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port
lsof -ti:5000 | xargs kill -9
```

### MongoDB Connection Error
- Verify connection string
- Check IP whitelist in Atlas
- Ensure user permissions

### CORS Issues
- Update CORS_ORIGIN in backend .env
- Ensure frontend URL matches

### Authentication Failures
- Clear browser cookies
- Check JWT_SECRET consistency
- Verify token expiration

## Production Deployment

See `DEPLOYMENT.md` for detailed deployment instructions for:
- Vercel (Frontend)
- Railway/Render (Backend)
- MongoDB Atlas (Database)
- Environment configuration
- Monitoring setup

## Performance Metrics

Target metrics:
- Lighthouse Score: 90+
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- API Response Time: < 200ms

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
- Create GitHub issue
- Check DEPLOYMENT.md for common issues
- Review API documentation

## Roadmap

- [ ] Social authentication (OAuth)
- [ ] Two-factor authentication
- [ ] Advanced analytics & charts
- [ ] File upload system
- [ ] Real-time notifications (WebSocket)
- [ ] Multi-language support
- [ ] API rate limiting
- [ ] Payment integration (Stripe)

---

**Built with ❤️ using modern web technologies**

Next.js • Express • MongoDB • Tailwind CSS • TypeScript

Visit the project repository for more information and updates.
