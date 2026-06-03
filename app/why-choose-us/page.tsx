"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function WhyChooseUsPage() {
  const reasons = [
    "Industry-leading security with JWT authentication",
    "Beautiful, responsive UI that works on all devices",
    "Role-based access control for enhanced management",
    "Real-time notifications and alerts",
    "Advanced analytics and reporting",
    "Dedicated customer support 24/7",
    "Regular updates and feature releases",
    "Scalable infrastructure for growing businesses",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <Navbar />

      <main className="pt-24">
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground text-center mb-6">
              Why Choose ProDash?
            </h1>
            <p className="text-xl text-muted-foreground text-center mb-12">
              Discover what makes us the preferred choice for businesses
              worldwide
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {reasons.map((reason, idx) => (
                <Card
                  key={idx}
                  className="p-6 border border-primary/20 bg-card/50 flex gap-4"
                >
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <p className="text-muted-foreground">{reason}</p>
                </Card>
              ))}
            </div>

            <Card className="mt-12 p-8 border border-primary/20 bg-card/50">
              <h2 className="text-2xl font-bold text-foreground mb-4">
                The ProDash Advantage
              </h2>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="text-primary">•</span>
                  <span>Trusted by thousands of users globally</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary">•</span>
                  <span>
                    99.9% uptime guarantee with reliable infrastructure
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary">•</span>
                  <span>Easy integration with existing systems</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary">•</span>
                  <span>Cost-effective solutions for all business sizes</span>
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
