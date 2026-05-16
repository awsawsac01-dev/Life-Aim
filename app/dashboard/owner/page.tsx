'use client';

import React from 'react';
import { DashboardSidebar } from '@/components/DashboardSidebar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/app/context/AuthContext';
import { Users, TrendingUp, BarChart3, Activity, ArrowUpRight, MoreHorizontal } from 'lucide-react';

export default function OwnerDashboard() {
  const { user } = useAuth();

  const stats = [
    {
      label: 'Total Users',
      value: '1,234',
      change: '+24.5%',
      icon: <Users className="w-8 h-8" />,
      color: 'bg-primary/20',
    },
    {
      label: 'Active Sessions',
      value: '456',
      change: '+12.3%',
      icon: <Activity className="w-8 h-8" />,
      color: 'bg-accent/20',
    },
    {
      label: 'Revenue',
      value: '$98,450',
      change: '+42.5%',
      icon: <TrendingUp className="w-8 h-8" />,
      color: 'bg-green-500/20',
    },
    {
      label: 'Growth Rate',
      value: '23.5%',
      change: '+5.2%',
      icon: <BarChart3 className="w-8 h-8" />,
      color: 'bg-blue-500/20',
    },
  ];

  const recentUsers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Client', status: 'Active', joined: '2 days ago' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Client', status: 'Active', joined: '5 days ago' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Client', status: 'Inactive', joined: '1 week ago' },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <DashboardSidebar role="owner" />

      {/* Main Content */}
      <main className="flex-1 overflow-auto pt-20 md:pt-0">
        <div className="p-4 sm:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
              Admin Dashboard
            </h1>
            <p className="text-muted-foreground">Welcome back, {user?.name || 'Admin'}! Here&apos;s your platform overview.</p>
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

          {/* Users Table Section */}
          <Card className="border border-primary/20 bg-card/50 overflow-hidden">
            <div className="p-6 border-b border-border/50">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-foreground">Recent Users</h2>
                <Button variant="outline" size="sm" className="border-border/50">
                  View All
                </Button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/50 bg-secondary/20">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Name</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Email</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Role</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Joined</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map((user) => (
                    <tr key={user.id} className="border-b border-border/30 hover:bg-secondary/10 transition">
                      <td className="px-6 py-4 text-sm text-foreground font-medium">{user.name}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{user.email}</td>
                      <td className="px-6 py-4 text-sm text-foreground">{user.role}</td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            user.status === 'Active'
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-gray-500/20 text-gray-400'
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{user.joined}</td>
                      <td className="px-6 py-4 text-sm">
                        <button className="p-2 hover:bg-secondary/20 rounded-lg transition">
                          <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
