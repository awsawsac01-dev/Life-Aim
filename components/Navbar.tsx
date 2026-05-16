'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Vision & Mission', href: '/vision-mission' },
  { label: 'Why Choose Us', href: '/why-choose-us' },
  { label: 'Business Plan', href: '/business-plan' },
  { label: 'Direct Selling', href: '/direct-selling' },
  { label: 'Cost of Living', href: '/cost-of-living' },
  { label: 'Traditional vs Direct', href: '/traditional-vs-direct' },
  { label: 'Network Marketing', href: '/network-marketing' },
  { label: 'Types of Income', href: '/types-of-income' },
  { label: 'ID Activation', href: '/id-activation' },
  { label: 'Retail Profit', href: '/retail-profit' },
  { label: 'Matching Income', href: '/matching-income' },
  { label: 'Daily Capping', href: '/daily-capping' },
  { label: 'Sponsor Matching', href: '/sponsor-matching' },
  { label: 'Royalty Income', href: '/royalty-income' },
  { label: 'Rewards & Rank', href: '/rewards-rank' },
  { label: 'Offers & Bonus', href: '/offers-bonus' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Terms & Conditions', href: '/terms-conditions' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/20 backdrop-blur-md bg-background/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="text-white font-bold text-sm">PD</span>
          </div>
          <span className="text-xl font-bold text-foreground hidden sm:inline">ProDash</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex gap-1 items-center max-w-2xl overflow-x-auto">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'px-3 py-2 text-sm font-medium rounded-lg transition whitespace-nowrap',
                pathname === link.href
                  ? 'text-primary bg-primary/10'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/20'
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-lg hover:bg-secondary/20 transition"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Auth Buttons */}
        <div className="flex gap-2 flex-shrink-0">
          <Link href="/auth/signin">
            <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
              Sign In
            </Button>
          </Link>
          <Link href="/auth/signup">
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              Get Started
            </Button>
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-border/20 bg-background/95 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  'block px-4 py-2 rounded-lg transition text-sm font-medium',
                  pathname === link.href
                    ? 'text-primary bg-primary/10'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/20'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
