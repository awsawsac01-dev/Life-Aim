'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card } from '@/components/ui/card';

export default function TypesOfIncomePage() {
  const incomeTypes = [
    { title: 'Retail Profit', description: 'Earn markup on retail sales to end customers' },
    { title: 'Wholesale Commission', description: 'Commissions from wholesale purchases' },
    { title: 'Matching Bonus', description: 'Bonuses based on team matching sales' },
    { title: 'Sponsor Bonus', description: 'Additional income from sponsored members' },
    { title: 'Royalty Income', description: 'Residual income from your organization' },
    { title: 'Rank Achievement', description: 'Special bonuses for achieving rank milestones' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <Navbar />
      <main className="pt-24">
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground text-center mb-6">Types of Income</h1>
            <p className="text-xl text-muted-foreground text-center mb-12">
              Multiple ways to earn with our platform
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {incomeTypes.map((type, idx) => (
                <Card key={idx} className="p-6 border border-primary/20 bg-card/50 hover:bg-card/80 transition">
                  <h3 className="text-xl font-bold text-foreground mb-2">{type.title}</h3>
                  <p className="text-muted-foreground">{type.description}</p>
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
