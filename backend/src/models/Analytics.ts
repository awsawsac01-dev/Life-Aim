import mongoose, { Document, Schema } from 'mongoose';

export interface IAnalytics extends Document {
  _id: string;
  totalUsers: number;
  activeSessions: number;
  totalRevenue: number;
  growthRate: number;
  lastUpdated: Date;
  createdAt: Date;
}

const analyticsSchema = new Schema<IAnalytics>(
  {
    totalUsers: {
      type: Number,
      default: 0,
    },
    activeSessions: {
      type: Number,
      default: 0,
    },
    totalRevenue: {
      type: Number,
      default: 0,
    },
    growthRate: {
      type: Number,
      default: 0,
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IAnalytics>('Analytics', analyticsSchema);
