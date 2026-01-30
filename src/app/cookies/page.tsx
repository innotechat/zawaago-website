import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cookie Policy - Zawaago Consulting',
  description: 'Cookie Policy for Zawaago Consulting. Learn how we use cookies and similar technologies on our website.',
  openGraph: {
    title: 'Cookie Policy - Zawaago Consulting',
    description: 'Cookie Policy for Zawaago Consulting. Learn how we use cookies and similar technologies on our website.',
    url: '/cookies',
  },
};

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Cookie Policy</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground mb-8">
              Last updated: January 30, 2025
            </p>

            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4">What Are Cookies</h2>
                <p className="text-muted-foreground">
                  Cookies are small text files that are placed on your computer or mobile device 
                  when you visit a website. They allow the website to remember your actions and 
                  preferences over a period of time.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">How We Use Cookies</h2>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Essential cookies: Required for the website to function properly</li>
                  <li>Performance cookies: Help us improve website performance</li>
                  <li>Functional cookies: Remember your preferences and settings</li>
                  <li>Marketing cookies: Used to deliver relevant advertisements</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Types of Cookies We Use</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Session Cookies</h3>
                    <p className="text-muted-foreground">
                      These are temporary cookies that expire when you close your browser. 
                      They help us track your movement through our website.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Persistent Cookies</h3>
                    <p className="text-muted-foreground">
                      These remain on your device for a set period or until you delete them. 
                      They help us recognize you when you return to our website.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Managing Cookies</h2>
                <p className="text-muted-foreground mb-4">
                  You can control and manage cookies in various ways:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Browser settings to block or delete cookies</li>
                  <li>Cookie consent banner on our website</li>
                  <li>Privacy settings in your browser</li>
                </ul>
                <p className="text-muted-foreground">
                  Note that blocking certain cookies may impact your experience on our website.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Third-Party Cookies</h2>
                <p className="text-muted-foreground">
                  We may use third-party services that place their own cookies on your device. 
                  These include analytics services, social media plugins, and advertising networks. 
                  Each third-party service has its own privacy policy and cookie policy.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Updates to This Policy</h2>
                <p className="text-muted-foreground">
                  We may update this Cookie Policy from time to time to reflect changes in our 
                  practices or for operational, legal, or regulatory reasons. We will notify you 
                  of any material changes by posting the new policy on this page.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
                <p className="text-muted-foreground">
                  If you have any questions about our Cookie Policy, please contact us at:
                </p>
                <div className="mt-4">
                  <p>Email: privacy@zawaago.com</p>
                  <p>Phone: +1 (234) 567-890</p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}