import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service - Zawaago Consulting',
  description: 'Terms of Service for Zawaago Consulting. Read our terms and conditions for using our website and services.',
  openGraph: {
    title: 'Terms of Service - Zawaago Consulting',
    description: 'Terms of Service for Zawaago Consulting. Read our terms and conditions for using our website and services.',
    url: '/terms',
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground mb-8">
              Last updated: January 30, 2025
            </p>

            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4">Agreement to Terms</h2>
                <p className="text-muted-foreground">
                  By accessing and using this website, you accept and agree to be bound by the terms 
                  and provision of this agreement.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Use License</h2>
                <p className="text-muted-foreground">
                  Permission is granted to temporarily download one copy of the materials on Zawaago 
                  Consulting's website for personal, non-commercial transitory viewing only. This is the 
                  grant of a license, not a transfer of title.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Disclaimer</h2>
                <p className="text-muted-foreground">
                  The materials on Zawaago Consulting's website are provided on an 'as is' basis. 
                  Zawaago Consulting makes no warranties, expressed or implied, and hereby disclaims and 
                  negates all other warranties including without limitation, implied warranties or 
                  conditions of merchantability, fitness for a particular purpose, or non-infringement 
                  of intellectual property or other violation of rights.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Limitations</h2>
                <p className="text-muted-foreground">
                  In no event shall Zawaago Consulting or its suppliers be liable for any damages 
                  (including, without limitation, damages for loss of data or profit, or due to 
                  business interruption) arising out of the use or inability to use the materials 
                  on Zawaago Consulting's website.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Revisions and Errata</h2>
                <p className="text-muted-foreground">
                  The materials appearing on Zawaago Consulting's website could include technical, 
                  typographical, or photographic errors. Zawaago Consulting does not warrant that 
                  any of the materials on its website are accurate, complete, or current.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Governing Law</h2>
                <p className="text-muted-foreground">
                  These terms and conditions are governed by and construed in accordance with the 
                  laws of New York, United States and you irrevocably submit to the exclusive 
                  jurisdiction of the courts in that State or location.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
                <p className="text-muted-foreground">
                  Questions about the Terms of Service should be sent to info@zawaago.com.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}