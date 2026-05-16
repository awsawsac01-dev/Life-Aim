'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card } from '@/components/ui/card';

export default function CostOfLivingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <Navbar />
      <main className="pt-24">
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground text-center mb-6">Cost of Living</h1>
            <Card className="p-8 border border-primary/20 bg-card/50">
              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  Understanding the cost of living is crucial for making informed financial decisions. 
                  Our platform provides transparent pricing and cost breakdowns for all services.
                </p>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-3">Affordability</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We offer flexible pricing plans that work for businesses of all sizes. No hidden fees, just transparent, 
                    honest pricing that gives you the best value for your investment.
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
