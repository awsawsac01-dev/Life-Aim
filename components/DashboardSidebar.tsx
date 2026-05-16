'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/app/context/AuthContext';
import {
  Menu,
  X,
  Home,
  Settings,
  User,
  Bell,
  LogOut,
  Users,
  BarChart3,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

interface DashboardSidebarProps {
  role: 'client' | 'owner';
}

export function DashboardSidebar({ role }: DashboardSidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { logout } = useAuth();

  const clientNav: NavItem[] = [
    { label: 'Dashboard', href: '/dashboard/client', icon: <Home className="w-5 h-5" /> },
    { label: 'Profile', href: '/dashboard/client/profile', icon: <User className="w-5 h-5" /> },
    { label: 'Notifications', href: '/dashboard/client/notifications', icon: <Bell className="w-5 h-5" /> },
    { label: 'Settings', href: '/dashboard/client/settings', icon: <Settings className="w-5 h-5" /> },
  ];

  const ownerNav: NavItem[] = [
    { label: 'Dashboard', href: '/dashboard/owner', icon: <Home className="w-5 h-5" /> },
    { label: 'Users', href: '/dashboard/owner/users', icon: <Users className="w-5 h-5" /> },
    { label: 'Analytics', href: '/dashboard/owner/analytics', icon: <BarChart3 className="w-5 h-5" /> },
    { label: 'Profile', href: '/dashboard/owner/profile', icon: <User className="w-5 h-5" /> },
    { label: 'Settings', href: '/dashboard/owner/settings', icon: <Settings className="w-5 h-5" /> },
  ];

  const navItems = role === 'client' ? clientNav : ownerNav;

  const handleLogout = async () => {
    await logout();
    window.location.href = '/';
  };

  const isActive = (href: string) => pathname === href;

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 md:hidden p-2 rounded-lg bg-card border border-border hover:bg-secondary/20 transition"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 h-screen w-64 bg-sidebar border-r border-sidebar-border z-40 transition-transform duration-300 md:translate-x-0 overflow-y-auto',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Logo */}
        <div className="p-6 border-b border-sidebar-border">
          <Link href={role === 'client' ? '/dashboard/client' : '/dashboard/owner'} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-white font-bold text-sm">PD</span>
            </div>
            <span className="text-lg font-bold text-sidebar-foreground">ProDash</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200',
                isActive(item.href)
                  ? 'bg-sidebar-primary/20 text-sidebar-primary border border-sidebar-primary/30'
                  : 'text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/10'
              )}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="absolute bottom-4 left-4 right-4">
          <Button
            onClick={handleLogout}
            variant="outline"
            size="sm"
            className="w-full gap-2 border-sidebar-border hover:bg-sidebar-accent/10"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content Spacer */}
      <div className="hidden md:block w-64" />
    </>
  );
}
