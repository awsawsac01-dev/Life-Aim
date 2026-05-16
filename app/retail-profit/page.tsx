'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card } from '@/components/ui/card';

export default function RetailProfitPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <Navbar />
      <main className="pt-24">
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground text-center mb-6">Retail Profit</h1>
            <Card className="p-8 border border-primary/20 bg-card/50">
              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  Earn retail profit by selling products directly to end customers. This is the foundation of building 
                  a sustainable business through direct selling.
                </p>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-3">How Retail Profit Works</h2>
                  <ul className="space-y-3">
                    <li className="flex gap-3 text-muted-foreground">
                      <span className="text-primary">•</span>
                      <span>Purchase products at wholesale price</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <span className="text-primary">•</span>
                      <span>Sell at retail price to customers</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <span className="text-primary">•</span>
                      <span>Keep the difference as profit</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-3">Benefits</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Retail profit provides immediate income opportunities with no recruitment necessary. 
                    Build a loyal customer base and grow your retail business.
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
