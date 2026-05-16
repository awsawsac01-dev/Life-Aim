import { Router, Response } from 'express';
import { body, validationResult } from 'express-validator';
import User from '../models/User.js';
import { generateToken } from '../utils/jwt.js';
import { AppError } from '../utils/errorHandler.js';
import { protect, AuthRequest } from '../middleware/auth.js';

const router = Router();

// Signup
router.post(
  '/signup',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
    body('role').isIn(['client', 'owner']).withMessage('Invalid role'),
  ],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ success: false, errors: errors.array() });
        return;
      }

      const { name, email, password, role } = req.body;

      // Check if user exists
      let user = await User.findOne({ email });
      if (user) {
        throw new AppError('User already exists', 400);
      }

      // Create user
      user = await User.create({
        name,
        email,
        password,
        role,
      });

      // Generate token
      const token = generateToken({ id: user._id as string, role: user.role });

      // Set cookie
      res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      // Return user
      const userResponse = {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        createdAt: user.createdAt,
      };

      res.status(201).json({
        success: true,
        user: userResponse,
        token,
      });
    } catch (error) {
      const message = error instanceof AppError ? error.message : 'Signup failed';
      res.status(error instanceof AppError ? error.statusCode : 500).json({
        success: false,
        message,
      });
    }
  }
);

// Login
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
    body('role').isIn(['client', 'owner']).withMessage('Invalid role'),
  ],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ success: false, errors: errors.array() });
        return;
      }

      const { email, password, role } = req.body;

      // Find user
      const user = await User.findOne({ email }).select('+password');
      if (!user) {
        throw new AppError('Invalid credentials', 401);
      }

      // Check role match
      if (user.role !== role) {
        throw new AppError('Invalid role for this account', 401);
      }

      // Verify password
      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
        throw new AppError('Invalid credentials', 401);
      }

      // Generate token
      const token = generateToken({ id: user._id as string, role: user.role });

      // Set cookie
      res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      // Return user
      const userResponse = {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        createdAt: user.createdAt,
      };

      res.status(200).json({
        success: true,
        user: userResponse,
        token,
      });
    } catch (error) {
      const message = error instanceof AppError ? error.message : 'Login failed';
      res.status(error instanceof AppError ? error.statusCode : 500).json({
        success: false,
        message,
      });
    }
  }
);

// Get current user
router.get('/me', protect, async (req: AuthRequest, res: Response) => {
  try {
    const user = req.user;
    const userResponse = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      createdAt: user.createdAt,
    };

    res.status(200).json(userResponse);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to get user';
    res.status(500).json({
      success: false,
      message,
    });
  }
});

// Logout
router.post('/logout', (req: AuthRequest, res: Response) => {
  res.clearCookie('token');
  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
});

export default router;
