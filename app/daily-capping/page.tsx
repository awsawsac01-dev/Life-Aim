'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card } from '@/components/ui/card';

export default function DailyCapoingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <Navbar />
      <main className="pt-24">
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground text-center mb-6">Daily Capping</h1>
            <Card className="p-8 border border-primary/20 bg-card/50">
              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  Daily capping is a fair compensation mechanism that limits daily earnings to maintain equity 
                  across all participants while ensuring sustainable business growth.
                </p>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-3">How Daily Capping Works</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    There is a daily maximum earnings limit to ensure fair distribution of company resources 
                    and opportunities among all members.
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="text-primary">•</span>
                      <span>Ensures fair opportunity for all members</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary">•</span>
                      <span>Encourages consistency and dedication</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary">•</span>
                      <span>Promotes long-term business sustainability</span>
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
