'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function IdActivationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <Navbar />
      <main className="pt-24">
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground text-center mb-6">ID Activation</h1>
            <Card className="p-8 border border-primary/20 bg-card/50">
              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  Getting started with ProDash is simple. Activate your ID and begin your journey to financial freedom.
                </p>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-3">Activation Steps</h2>
                  <ol className="space-y-3">
                    <li className="flex gap-3 text-muted-foreground">
                      <span className="text-primary font-bold">1.</span>
                      <span>Create your account on our platform</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <span className="text-primary font-bold">2.</span>
                      <span>Complete your profile with accurate information</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <span className="text-primary font-bold">3.</span>
                      <span>Activate your membership</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <span className="text-primary font-bold">4.</span>
                      <span>Start building your network</span>
                    </li>
                  </ol>
                </div>
                <div className="pt-4">
                  <Link href="/auth/signup">
                    <Button className="bg-primary hover:bg-primary/90 gap-2">
                      Activate Your ID Now <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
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
