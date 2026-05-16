'use client';

import React, { useState } from 'react';
import { DashboardSidebar } from '@/components/DashboardSidebar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bell, Trash2, CheckCircle2 } from 'lucide-react';

interface Notification {
  id: number;
  title: string;
  message: string;
  type: 'success' | 'warning' | 'error' | 'info';
  timestamp: string;
  read: boolean;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      title: 'Project Completed',
      message: 'Your project "Dashboard Redesign" has been completed successfully.',
      type: 'success',
      timestamp: '2 hours ago',
      read: false,
    },
    {
      id: 2,
      title: 'Team Invitation',
      message: 'You have been invited to join the "Product Team".',
      type: 'info',
      timestamp: '5 hours ago',
      read: false,
    },
    {
      id: 3,
      title: 'System Update',
      message: 'A new system update is available. Please update to the latest version.',
      type: 'warning',
      timestamp: '1 day ago',
      read: true,
    },
    {
      id: 4,
      title: 'Payment Failed',
      message: 'Your payment could not be processed. Please update your payment method.',
      type: 'error',
      timestamp: '2 days ago',
      read: true,
    },
  ]);

  const handleMarkAsRead = (id: number) => {
    setNotifications(notifications.map(notif =>
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const handleDelete = (id: number) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-green-500/10 border-green-500/20 text-green-400';
      case 'warning':
        return 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400';
      case 'error':
        return 'bg-red-500/10 border-red-500/20 text-red-400';
      default:
        return 'bg-blue-500/10 border-blue-500/20 text-blue-400';
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto pt-20 md:pt-0">
        <div className="p-4 sm:p-8 max-w-3xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground">Notifications</h1>
              {unreadCount > 0 && (
                <p className="text-muted-foreground">You have {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}</p>
              )}
            </div>
            {unreadCount > 0 && (
              <Button
                onClick={handleMarkAllAsRead}
                variant="outline"
                size="sm"
                className="border-border/50"
              >
                Mark all as read
              </Button>
            )}
          </div>

          {notifications.length === 0 ? (
            <Card className="p-12 text-center border border-primary/20 bg-card/50">
              <Bell className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-foreground mb-2">No Notifications</h2>
              <p className="text-muted-foreground">You&apos;re all caught up! Check back later for updates.</p>
            </Card>
          ) : (
            <div className="space-y-3">
              {notifications.map(notification => (
                <Card
                  key={notification.id}
                  className={`p-6 border transition duration-200 ${
                    notification.read
                      ? 'border-border/30 bg-card/30 opacity-70'
                      : 'border-primary/20 bg-card/50'
                  }`}
                >
                  <div className="flex gap-4">
                    {/* Icon */}
                    <div className={`p-3 rounded-lg h-fit ${getTypeColor(notification.type)}`}>
                      <Bell className="w-5 h-5" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="font-semibold text-foreground">{notification.title}</h3>
                        <span className="text-xs text-muted-foreground whitespace-nowrap">
                          {notification.timestamp}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{notification.message}</p>

                      <div className="flex gap-2">
                        {!notification.read && (
                          <Button
                            onClick={() => handleMarkAsRead(notification.id)}
                            size="sm"
                            variant="outline"
                            className="border-border/50 gap-2"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            Mark as read
                          </Button>
                        )}
                        <Button
                          onClick={() => handleDelete(notification.id)}
                          size="sm"
                          variant="outline"
                          className="border-border/50 gap-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
