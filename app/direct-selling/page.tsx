'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card } from '@/components/ui/card';

export default function DirectSellingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <Navbar />
      <main className="pt-24">
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground text-center mb-6">Direct Selling History</h1>
            <Card className="p-8 border border-primary/20 bg-card/50">
              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  Direct selling has a rich history spanning centuries, evolving from door-to-door trading to modern network marketing. 
                  Today, it represents a legitimate business model used by millions worldwide.
                </p>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-3">Evolution</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Direct selling has evolved significantly with advancements in technology and business practices. 
                    Modern direct selling platforms leverage digital tools to create transparent, scalable opportunities.
                  </p>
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
