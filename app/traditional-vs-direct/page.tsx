'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card } from '@/components/ui/card';

export default function TraditionalVsDirectPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <Navbar />
      <main className="pt-24">
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground text-center mb-6">Traditional vs Direct Marketing</h1>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="p-8 border border-primary/20 bg-card/50">
                <h2 className="text-2xl font-bold text-foreground mb-4">Traditional Marketing</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Centralized distribution</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Higher overhead costs</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Passive customer engagement</span>
                  </li>
                </ul>
              </Card>
              <Card className="p-8 border border-primary/20 bg-card/50">
                <h2 className="text-2xl font-bold text-foreground mb-4">Direct Marketing</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Decentralized network</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Lower operational costs</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Active community participation</span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
