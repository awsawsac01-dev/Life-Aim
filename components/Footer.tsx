"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="border-t border-border/20 bg-secondary/10 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-white font-bold text-sm">PD</span>
              </div>
              <span className="text-lg font-bold text-foreground">ProDash</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Premium role-based dashboard platform for clients and
              administrators.
            </p>
          </div>
          <div className="col-span-1">
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-muted-foreground hover:text-foreground transition"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/vision-mission"
                  className="text-sm text-muted-foreground hover:text-foreground transition"
                >
                  Vision & Mission
                </Link>
              </li>
              <li>
                <Link
                  href="/why-choose-us"
                  className="text-sm text-muted-foreground hover:text-foreground transition"
                >
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-muted-foreground hover:text-foreground transition"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/business-plan"
                  className="text-sm text-muted-foreground hover:text-foreground transition"
                >
                  Business Plan
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="text-sm text-muted-foreground hover:text-foreground transition"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-conditions"
                  className="text-sm text-muted-foreground hover:text-foreground transition"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="font-semibold text-foreground mb-4">
              Connect With Us
            </h4>
            <div className="space-y-2">
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Button
                  size="sm"
                  className="bg-green-600 hover:bg-green-700 gap-2 w-full"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </Button>
              </a>
              <p className="text-xs text-muted-foreground">
                Available 24/7 for support
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-border/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              &copy; 2024 ProDash. All rights reserved.
            </p>
            <div className="flex gap-4">
              <Link
                href="/terms-conditions"
                className="text-sm text-muted-foreground hover:text-foreground transition"
              >
                Terms
              </Link>
              <Link
                href="/about"
                className="text-sm text-muted-foreground hover:text-foreground transition"
              >
                Privacy
              </Link>
              <Link
                href="/contact"
                className="text-sm text-muted-foreground hover:text-foreground transition"
              >
                Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
