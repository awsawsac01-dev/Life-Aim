'use client';

import React, { useState } from 'react';
import { DashboardSidebar } from '@/components/DashboardSidebar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/app/context/AuthContext';
import { User, Mail, Calendar, Loader2 } from 'lucide-react';

export default function ClientProfilePage() {
  const { user, updateProfile } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      await updateProfile(formData);
      setMessage('Profile updated successfully!');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto pt-20 md:pt-0">
        <div className="p-4 sm:p-8 max-w-2xl">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-8">Profile Settings</h1>

          {/* Profile Card */}
          <Card className="p-8 border border-primary/20 bg-card/50 mb-6">
            {/* Avatar Section */}
            <div className="flex flex-col sm:flex-row items-center gap-6 pb-8 border-b border-border/50 mb-8">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <User className="w-10 h-10 text-foreground" />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h2 className="text-2xl font-bold text-foreground mb-1">{user?.name}</h2>
                <p className="text-muted-foreground">{user?.email}</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Member since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
                </p>
              </div>
              <Button variant="outline" className="border-border/50">
                Change Avatar
              </Button>
            </div>

            {/* Form */}
            {message && (
              <div className="mb-6 p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm">
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="bg-secondary/20 border-border/50"
                    icon={<User className="w-4 h-4" />}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="bg-secondary/20 border-border/50"
                    icon={<Mail className="w-4 h-4" />}
                  />
                </div>
              </div>

              {/* User Info Display */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-4 rounded-lg bg-secondary/20 border border-border/50">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">User ID</p>
                  <p className="text-sm font-mono text-foreground">{user?.id}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Account Type</p>
                  <p className="text-sm font-medium text-foreground capitalize">{user?.role} Account</p>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-primary hover:bg-primary/90 gap-2"
              >
                {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                {isLoading ? 'Saving...' : 'Save Changes'}
              </Button>
            </form>
          </Card>

          {/* Danger Zone */}
          <Card className="p-6 border border-destructive/20 bg-destructive/5">
            <h3 className="text-lg font-bold text-foreground mb-2">Danger Zone</h3>
            <p className="text-sm text-muted-foreground mb-4">Once you delete your account, there is no going back.</p>
            <Button variant="destructive" size="sm">
              Delete Account
            </Button>
          </Card>
        </div>
      </main>
    </div>
  );
}
