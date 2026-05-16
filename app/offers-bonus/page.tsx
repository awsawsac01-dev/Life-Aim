'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card } from '@/components/ui/card';
import { Gift } from 'lucide-react';

export default function OffersBonusPage() {
  const offers = [
    { title: 'Welcome Bonus', description: 'Special offer for new members' },
    { title: 'Referral Bonus', description: 'Earn for referring new members' },
    { title: 'Seasonal Promotions', description: 'Limited-time offers throughout the year' },
    { title: 'Volume Bonuses', description: 'Extra incentives for high volume sales' },
    { title: 'Team Bonuses', description: 'Rewards for team achievements' },
    { title: 'Milestone Rewards', description: 'Special recognition and rewards' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <Navbar />
      <main className="pt-24">
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground text-center mb-6">Offers & Bonuses</h1>
            <p className="text-xl text-muted-foreground text-center mb-12">
              Maximize your earnings with our special offers
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {offers.map((offer, idx) => (
                <Card key={idx} className="p-6 border border-primary/20 bg-card/50 hover:bg-card/80 transition">
                  <div className="flex gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-primary/20">
                      <Gift className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{offer.title}</h3>
                    </div>
                  </div>
                  <p className="text-muted-foreground">{offer.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
