'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card } from '@/components/ui/card';

export default function SponsorMatchingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <Navbar />
      <main className="pt-24">
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground text-center mb-6">Sponsor Matching Income</h1>
            <Card className="p-8 border border-primary/20 bg-card/50">
              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  Sponsor matching income rewards you for directly sponsoring active members. 
                  Earn additional bonuses based on your sponsored member's sales performance.
                </p>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-3">Benefits</h2>
                  <ul className="space-y-3">
                    <li className="flex gap-3 text-muted-foreground">
                      <span className="text-primary">•</span>
                      <span>Additional income from sponsored members</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <span className="text-primary">•</span>
                      <span>Incentivizes helping others succeed</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <span className="text-primary">•</span>
                      <span>Builds strong team relationships</span>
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
