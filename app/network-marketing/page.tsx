'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card } from '@/components/ui/card';

export default function NetworkMarketingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <Navbar />
      <main className="pt-24">
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground text-center mb-6">Network Marketing</h1>
            <Card className="p-8 border border-primary/20 bg-card/50">
              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  Network marketing is a legitimate business model where independent distributors build networks 
                  to sell products and recruit others. Success comes from effort, dedication, and ethical practices.
                </p>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-3">How It Works</h2>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="text-primary">1.</span>
                      <span>Join as a distributor</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary">2.</span>
                      <span>Build your network of customers</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary">3.</span>
                      <span>Earn commission on sales</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary">4.</span>
                      <span>Grow your team and earnings</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
