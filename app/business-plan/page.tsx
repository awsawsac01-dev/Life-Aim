'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card } from '@/components/ui/card';

export default function BusinessPlanPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <Navbar />
      <main className="pt-24">
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground text-center mb-6">Business Plan</h1>
            <Card className="p-8 border border-primary/20 bg-card/50">
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-3">Overview</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Our comprehensive business plan outlines our strategy for growth, innovation, and sustainable success. 
                    We focus on delivering value to our customers while maintaining operational excellence.
                  </p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-3">Strategic Goals</h2>
                  <ul className="space-y-2">
                    <li className="flex gap-3 text-muted-foreground">
                      <span className="text-primary">•</span>
                      <span>Expand market reach to new regions</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <span className="text-primary">•</span>
                      <span>Develop innovative features based on customer feedback</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <span className="text-primary">•</span>
                      <span>Build strategic partnerships with industry leaders</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <span className="text-primary">•</span>
                      <span>Invest in team development and hiring talent</span>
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
