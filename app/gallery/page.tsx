'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card } from '@/components/ui/card';
import { Image as ImageIcon } from 'lucide-react';

export default function GalleryPage() {
  const galleryImages = [
    { title: 'Team Meeting', category: 'Events' },
    { title: 'Product Launch', category: 'Events' },
    { title: 'Company Culture', category: 'Culture' },
    { title: 'Training Session', category: 'Training' },
    { title: 'Success Stories', category: 'Testimonials' },
    { title: 'Office Space', category: 'Facilities' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <Navbar />
      <main className="pt-24">
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground text-center mb-6">Gallery</h1>
            <p className="text-xl text-muted-foreground text-center mb-12">
              Explore our moments and memories
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.map((image, idx) => (
                <Card 
                  key={idx} 
                  className="p-0 border border-primary/20 bg-card/50 overflow-hidden hover:border-primary/40 transition cursor-pointer"
                >
                  <div className="w-full aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <ImageIcon className="w-12 h-12 text-primary/50" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-foreground mb-2">{image.title}</h3>
                    <p className="text-sm text-muted-foreground">{image.category}</p>
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-muted-foreground">
                More images coming soon. Follow us on social media for the latest updates!
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
