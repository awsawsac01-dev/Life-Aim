"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Lightbulb, Target } from "lucide-react";

export default function VisionMissionPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <Navbar />

      <main className="pt-24">
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-5xl font-bold text-foreground mb-6">
                Vision & Mission
              </h1>
              <p className="text-xl text-muted-foreground">
                Our commitment to excellence and innovation
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="p-8 border border-primary/20 bg-card/50">
                <div className="flex gap-4 mb-6">
                  <div className="p-3 rounded-lg bg-primary/20">
                    <Lightbulb className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">
                      Our Vision
                    </h2>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To be the global leader in providing innovative, secure, and
                  user-friendly dashboard solutions that empower businesses of
                  all sizes to achieve their goals.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We envision a world where technology is accessible to
                  everyone, enabling organizations to focus on what matters most
                  - growing their business and serving their customers.
                </p>
              </Card>

              <Card className="p-8 border border-primary/20 bg-card/50">
                <div className="flex gap-4 mb-6">
                  <div className="p-3 rounded-lg bg-accent/20">
                    <Target className="w-8 h-8 text-accent" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">
                      Our Mission
                    </h2>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To deliver exceptional software solutions that streamline
                  operations, enhance productivity, and drive business success
                  through innovative technology.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We are committed to continuous improvement, customer
                  satisfaction, and building a community of successful users
                  worldwide.
                </p>
              </Card>
            </div>

            <div className="mt-12">
              <h2 className="text-3xl font-bold text-foreground text-center mb-8">
                Our Core Values
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: "Innovation",
                    description:
                      "Continuously improving and adopting new technologies",
                  },
                  {
                    title: "Integrity",
                    description:
                      "Building trust through transparency and ethical practices",
                  },
                  {
                    title: "Excellence",
                    description:
                      "Delivering quality products and outstanding service",
                  },
                ].map((value, idx) => (
                  <Card
                    key={idx}
                    className="p-6 border border-primary/20 bg-card/50 hover:bg-card/80 transition"
                  >
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
