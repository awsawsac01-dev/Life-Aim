"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <Navbar />

      <main className="pt-24">
        <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-border/20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6">
              About ProDash
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Learn about our mission to revolutionize dashboard management and
              empower businesses worldwide.
            </p>
          </div>
        </section>

        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 border border-primary/20 bg-card/50">
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">
                    Who We Are
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    ProDash is a modern SaaS platform designed to help
                    businesses manage their operations efficiently. We provide
                    role-based dashboards that are intuitive, secure, and
                    powerful. Our platform is built with the latest technologies
                    to ensure reliability and performance.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">
                    Our Story
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Founded with a vision to simplify business management,
                    ProDash has grown into a comprehensive solution trusted by
                    hundreds of businesses. We believe that great software
                    should be accessible, beautiful, and powerful.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">
                    What We Offer
                  </h2>
                  <ul className="space-y-3">
                    <li className="flex gap-3 text-muted-foreground">
                      <span className="text-primary font-bold">•</span>
                      <span>
                        Intuitive dashboards for both clients and administrators
                      </span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <span className="text-primary font-bold">•</span>
                      <span>
                        Enterprise-grade security with JWT authentication
                      </span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <span className="text-primary font-bold">•</span>
                      <span>
                        Fully responsive design that works on all devices
                      </span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <span className="text-primary font-bold">•</span>
                      <span>24/7 customer support and regular updates</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>

            <div className="mt-12 text-center">
              <Link href="/auth/signup">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 gap-2"
                >
                  Start Your Journey <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
