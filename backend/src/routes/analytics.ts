import { Router, Response } from 'express';
import Analytics from '../models/Analytics.js';
import User from '../models/User.js';
import { protect, authorize, AuthRequest } from '../middleware/auth.js';

const router = Router();

// Get dashboard stats (owner only)
router.get('/stats', protect, authorize('owner'), async (req: AuthRequest, res: Response) => {
  try {
    const totalUsers = await User.countDocuments();
    const clientUsers = await User.countDocuments({ role: 'client' });
    const ownerUsers = await User.countDocuments({ role: 'owner' });

    const stats = {
      totalUsers,
      clientUsers,
      ownerUsers,
      activeSessions: Math.floor(totalUsers * 0.7), // Simulated
      revenue: '$98,450',
      growthRate: '23.5%',
    };

    res.status(200).json({
      success: true,
      stats,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to get stats';
    res.status(500).json({
      success: false,
      message,
    });
  }
});

// Get client dashboard stats
router.get('/client/stats', protect, authorize('client'), async (req: AuthRequest, res: Response) => {
  try {
    const stats = {
      totalRevenue: '$12,450',
      activeProjects: 8,
      teamMembers: 24,
      alerts: 3,
      recentActivity: [
        { action: 'Project completed', date: 'Today', status: 'success' },
        { action: 'Team meeting', date: 'Yesterday', status: 'pending' },
        { action: 'Client onboarded', date: '2 days ago', status: 'success' },
      ],
    };

    res.status(200).json({
      success: true,
      stats,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to get stats';
    res.status(500).json({
      success: false,
      message,
    });
  }
});

// Update analytics (scheduled task)
router.post('/update', protect, authorize('owner'), async (req: AuthRequest, res: Response) => {
  try {
    const totalUsers = await User.countDocuments();
    const activeSessions = Math.floor(totalUsers * 0.7);

    let analytics = await Analytics.findOne();
    if (!analytics) {
      analytics = await Analytics.create({
        totalUsers,
        activeSessions,
        totalRevenue: 98450,
        growthRate: 23.5,
      });
    } else {
      analytics.totalUsers = totalUsers;
      analytics.activeSessions = activeSessions;
      analytics.lastUpdated = new Date();
      await analytics.save();
    }

    res.status(200).json({
      success: true,
      analytics,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update analytics';
    res.status(500).json({
      success: false,
      message,
    });
  }
});

export default router;
