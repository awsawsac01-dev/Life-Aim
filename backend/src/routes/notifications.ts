import { Router, Response } from 'express';
import { body, validationResult } from 'express-validator';
import Notification from '../models/Notification.js';
import { protect, AuthRequest } from '../middleware/auth.js';
import { AppError } from '../utils/errorHandler.js';

const router = Router();

// Get user notifications
router.get('/', protect, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user._id;
    const notifications = await Notification.find({ userId }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: notifications.length,
      notifications,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to get notifications';
    res.status(500).json({
      success: false,
      message,
    });
  }
});

// Create notification (admin)
router.post(
  '/',
  protect,
  [
    body('userId').notEmpty().withMessage('User ID is required'),
    body('title').notEmpty().withMessage('Title is required'),
    body('message').notEmpty().withMessage('Message is required'),
    body('type').isIn(['success', 'warning', 'error', 'info']).withMessage('Invalid notification type'),
  ],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ success: false, errors: errors.array() });
        return;
      }

      const { userId, title, message, type } = req.body;

      const notification = await Notification.create({
        userId,
        title,
        message,
        type,
      });

      res.status(201).json({
        success: true,
        notification,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create notification';
      res.status(500).json({
        success: false,
        message,
      });
    }
  }
);

// Mark as read
router.patch('/:id/read', protect, async (req: AuthRequest, res: Response) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );

    if (!notification) {
      throw new AppError('Notification not found', 404);
    }

    res.status(200).json({
      success: true,
      notification,
    });
  } catch (error) {
    const statusCode = error instanceof AppError ? error.statusCode : 500;
    const message = error instanceof Error ? error.message : 'Failed to mark as read';
    res.status(statusCode).json({
      success: false,
      message,
    });
  }
});

// Delete notification
router.delete('/:id', protect, async (req: AuthRequest, res: Response) => {
  try {
    const notification = await Notification.findByIdAndDelete(req.params.id);

    if (!notification) {
      throw new AppError('Notification not found', 404);
    }

    res.status(200).json({
      success: true,
      message: 'Notification deleted',
    });
  } catch (error) {
    const statusCode = error instanceof AppError ? error.statusCode : 500;
    const message = error instanceof Error ? error.message : 'Failed to delete notification';
    res.status(statusCode).json({
      success: false,
      message,
    });
  }
});

export default router;
