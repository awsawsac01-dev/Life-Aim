import { Router, Response } from 'express';
import { body, validationResult } from 'express-validator';
import User from '../models/User.js';
import { protect, authorize, AuthRequest } from '../middleware/auth.js';
import { AppError } from '../utils/errorHandler.js';

const router = Router();

// Get all users (owner only)
router.get('/all', protect, authorize('owner'), async (req: AuthRequest, res: Response) => {
  try {
    const users = await User.find().select('-password');
    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to get users';
    res.status(500).json({
      success: false,
      message,
    });
  }
});

// Update profile
router.patch(
  '/profile',
  protect,
  [body('name').optional().notEmpty().withMessage('Name cannot be empty')],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ success: false, errors: errors.array() });
        return;
      }

      const { name, avatar } = req.body;
      const user = req.user;

      // Update fields
      if (name) user.name = name;
      if (avatar) user.avatar = avatar;

      await user.save();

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
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update profile';
      res.status(500).json({
        success: false,
        message,
      });
    }
  }
);

// Get user by ID (owner only)
router.get('/:id', protect, authorize('owner'), async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
      throw new AppError('User not found', 404);
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    const statusCode = error instanceof AppError ? error.statusCode : 500;
    const message = error instanceof Error ? error.message : 'Failed to get user';
    res.status(statusCode).json({
      success: false,
      message,
    });
  }
});

// Delete user (owner only)
router.delete('/:id', protect, authorize('owner'), async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      throw new AppError('User not found', 404);
    }

    res.status(200).json({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error) {
    const statusCode = error instanceof AppError ? error.statusCode : 500;
    const message = error instanceof Error ? error.message : 'Failed to delete user';
    res.status(statusCode).json({
      success: false,
      message,
    });
  }
});

export default router;
