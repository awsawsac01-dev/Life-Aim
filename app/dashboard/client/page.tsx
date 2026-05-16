'use client';

import React from 'react';
import { DashboardSidebar } from '@/components/DashboardSidebar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/app/context/AuthContext';
import { BarChart3, TrendingUp, Users, AlertCircle, ArrowUpRight } from 'lucide-react';

export default function ClientDashboard() {
  const { user } = useAuth();

  const stats = [
    {
      label: 'Total Revenue',
      value: '$12,450',
      change: '+12.5%',
      icon: <TrendingUp className="w-8 h-8" />,
      color: 'bg-primary/20',
    },
    {
      label: 'Active Projects',
      value: '8',
      change: '+2 this month',
      icon: <BarChart3 className="w-8 h-8" />,
      color: 'bg-accent/20',
    },
    {
      label: 'Team Members',
      value: '24',
      change: '+4 new',
      icon: <Users className="w-8 h-8" />,
      color: 'bg-secondary/20',
    },
    {
      label: 'Alerts',
      value: '3',
      change: '1 critical',
      icon: <AlertCircle className="w-8 h-8" />,
      color: 'bg-destructive/20',
    },
  ];

  const recentActivity = [
    { date: 'Today', action: 'Completed project deployment', status: 'success' },
    { date: 'Yesterday', action: 'Team meeting scheduled', status: 'pending' },
    { date: '2 days ago', action: 'New client onboarded', status: 'success' },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <DashboardSidebar role="client" />

      {/* Main Content */}
      <main className="flex-1 overflow-auto pt-20 md:pt-0">
        <div className="p-4 sm:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
              Welcome back, {user?.name || 'User'}!
            </h1>
            <p className="text-muted-foreground">Here&apos;s what&apos;s happening with your business today.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, idx) => (
              <Card
                key={idx}
                className="p-6 border border-primary/20 bg-card/50 hover:bg-card/80 transition duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    <div className="text-primary">{stat.icon}</div>
                  </div>
                  <span className="text-xs font-semibold text-primary/80 flex items-center gap-1">
                    <ArrowUpRight className="w-3 h-3" />
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-sm text-muted-foreground mb-1">{stat.label}</h3>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </Card>
            ))}
          </div>

          {/* Recent Activity Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Activity Card */}
            <Card className="lg:col-span-2 p-6 border border-primary/20 bg-card/50">
              <h2 className="text-xl font-bold text-foreground mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((activity, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 rounded-lg bg-secondary/10 border border-border/50 hover:border-primary/20 transition">
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{activity.action}</p>
                      <p className="text-sm text-muted-foreground">{activity.date}</p>
                    </div>
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        activity.status === 'success'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}
                    >
                      {activity.status === 'success' ? 'Completed' : 'Pending'}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Actions Card */}
            <Card className="p-6 border border-primary/20 bg-card/50">
              <h2 className="text-xl font-bold text-foreground mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Button className="w-full bg-primary hover:bg-primary/90 gap-2">
                  New Project
                </Button>
                <Button variant="outline" className="w-full gap-2 border-border/50">
                  View Reports
                </Button>
                <Button variant="outline" className="w-full gap-2 border-border/50">
                  Invite Team
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
