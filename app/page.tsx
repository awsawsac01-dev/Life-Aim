import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, BarChart3, Lock, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/20 backdrop-blur-md bg-background/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-white font-bold text-sm">PD</span>
            </div>
            <span className="text-xl font-bold text-foreground">ProDash</span>
          </div>
          <div className="hidden md:flex gap-6 items-center">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition">
              Features
            </Link>
            <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition">
              Pricing
            </Link>
            <Link href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition">
              Contact
            </Link>
          </div>
          <div className="flex gap-2">
            <Link href="/auth/signin">
              <Button variant="ghost" size="sm">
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
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/30 border border-primary/20 mb-6">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">
              Introducing ProDash - The Future of Dashboard Management
            </span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
            Modern SaaS Platform for{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Everyone
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Experience a premium, fully responsive dashboard platform built for clients and administrators. Powerful, intuitive, and beautiful.
          </p>
          
          <div className="flex gap-4 justify-center mb-16 flex-wrap">
            <Link href="/auth/signup?role=client">
              <Button size="lg" className="bg-primary hover:bg-primary/90 gap-2">
                Start as Client <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/auth/signup?role=owner">
              <Button size="lg" variant="outline" className="gap-2">
                Start as Admin <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          {/* Hero Image Placeholder */}
          <div className="rounded-xl border border-primary/20 bg-gradient-to-b from-primary/10 to-transparent p-8 h-96 flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="w-20 h-20 text-primary/30 mx-auto mb-4" />
              <p className="text-muted-foreground">Premium Dashboard Preview</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Powerful Features</h2>
            <p className="text-lg text-muted-foreground">Everything you need to succeed</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Lock className="w-8 h-8" />,
                title: 'Enterprise Security',
                description: 'JWT authentication, encrypted passwords, and protected routes for maximum security.',
              },
              {
                icon: <BarChart3 className="w-8 h-8" />,
                title: 'Advanced Analytics',
                description: 'Beautiful dashboard cards with real-time statistics and performance metrics.',
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: 'Lightning Fast',
                description: 'Optimized performance with smooth animations and instant load times.',
              },
            ].map((feature, idx) => (
              <Card key={idx} className="p-6 border border-primary/20 bg-card/50 hover:bg-card/80 transition">
                <div className="text-primary mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-foreground mb-6">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of users who are already using ProDash to manage their business.
          </p>
          <Link href="/auth/signup">
            <Button size="lg" className="bg-primary hover:bg-primary/90 gap-2">
              Create Your Account <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/20 py-8 px-4 sm:px-6 lg:px-8 bg-secondary/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-white font-bold text-xs">PD</span>
              </div>
              <span className="font-semibold text-foreground">ProDash</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Built with modern web technologies. &copy; 2024 ProDash. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
