'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card } from '@/components/ui/card';
import { Award } from 'lucide-react';

export default function RewardsRankPage() {
  const ranks = [
    { rank: 'Distributor', milestone: 'Get Started' },
    { rank: 'Senior', milestone: '500 PV sales' },
    { rank: 'Executive', milestone: '2000 PV sales' },
    { rank: 'Director', milestone: '5000 PV sales' },
    { rank: 'Crown', milestone: '10000 PV sales' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <Navbar />
      <main className="pt-24">
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground text-center mb-6">Rewards & Rank Achievement</h1>
            <p className="text-xl text-muted-foreground text-center mb-12">
              Progress through ranks and earn exclusive rewards
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
              {ranks.map((item, idx) => (
                <Card key={idx} className="p-6 border border-primary/20 bg-card/50 hover:bg-card/80 transition text-center">
                  <div className="flex justify-center mb-4">
                    <Award className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{item.rank}</h3>
                  <p className="text-sm text-muted-foreground">{item.milestone}</p>
                </Card>
              ))}
            </div>

            <Card className="p-8 border border-primary/20 bg-card/50">
              <h2 className="text-2xl font-bold text-foreground mb-4">Achievement Rewards</h2>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="text-primary">•</span>
                  <span>Rank-specific bonuses and commissions</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary">•</span>
                  <span>Exclusive products and offerings</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary">•</span>
                  <span>Special events and recognition</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary">•</span>
                  <span>Leadership opportunities</span>
                </li>
              </ul>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
