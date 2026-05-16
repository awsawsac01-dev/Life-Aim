'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card } from '@/components/ui/card';

export default function TermsConditionsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <Navbar />
      <main className="pt-24">
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground text-center mb-6">Terms & Conditions</h1>
            <Card className="p-8 border border-primary/20 bg-card/50">
              <div className="space-y-8 text-muted-foreground text-sm leading-relaxed">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">1. Terms of Service</h2>
                  <p>
                    By accessing and using ProDash, you accept and agree to be bound by the terms and provision of this agreement. 
                    If you do not agree to abide by the above, please do not use this service.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">2. Use License</h2>
                  <p>
                    Permission is granted to temporarily download one copy of the materials (information or software) on ProDash 
                    for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, 
                    and under this license you may not:
                  </p>
                  <ul className="mt-3 space-y-2">
                    <li>• Modifying or copying the materials</li>
                    <li>• Using the materials for any commercial purpose or for any public display</li>
                    <li>• Attempting to decompile or reverse engineer any software</li>
                    <li>• Removing any copyright or other proprietary notations</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">3. Disclaimer</h2>
                  <p>
                    The materials on ProDash are provided on an 'as is' basis. ProDash makes no warranties, expressed or implied, 
                    and hereby disclaims and negates all other warranties including, without limitation, implied warranties or 
                    conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property 
                    or other violation of rights.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">4. Limitations</h2>
                  <p>
                    In no event shall ProDash or its suppliers be liable for any damages (including, without limitation, damages 
                    for loss of data or profit, or due to business interruption) arising out of the use or inability to use the 
                    materials on ProDash.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">5. Accuracy of Materials</h2>
                  <p>
                    The materials appearing on ProDash could include technical, typographical, or photographic errors. ProDash does 
                    not warrant that any of the materials on ProDash are accurate, complete, or current. ProDash may make changes to 
                    the materials contained on ProDash at any time without notice.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">6. Links</h2>
                  <p>
                    ProDash has not reviewed all of the sites linked to its website and is not responsible for the contents of any 
                    such linked site. The inclusion of any link does not imply endorsement by ProDash of the site. Use of any such 
                    linked website is at the user's own risk.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">7. Modifications</h2>
                  <p>
                    ProDash may revise these terms of service for ProDash at any time without notice. By using this website, you are 
                    agreeing to be bound by the then current version of these terms of service.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">8. Governing Law</h2>
                  <p>
                    These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which 
                    ProDash operates, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
                  </p>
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
