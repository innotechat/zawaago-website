import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - Zawaago Consulting',
  description: 'Privacy Policy for Zawaago Consulting. Learn how we collect, use, and protect your personal information.',
  openGraph: {
    title: 'Privacy Policy - Zawaago Consulting',
    description: 'Privacy Policy for Zawaago Consulting. Learn how we collect, use, and protect your personal information.',
    url: '/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground mb-8">
              Last updated: January 30, 2025
            </p>

            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4">Introduction</h2>
                <p className="text-muted-foreground">
                  Zawaago Consulting ("we," "us," or "our") is committed to protecting your privacy. 
                  This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
                  when you visit our website and use our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Information We Collect</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Personal Information</h3>
                    <p className="text-muted-foreground">
                      We may collect personal information such as name, email address, phone number, 
                      company name, and job title when you contact us, subscribe to our newsletter, 
                      or use our services.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Usage Information</h3>
                    <p className="text-muted-foreground">
                      We collect information about how you interact with our website, including IP addresses, 
                      browser type, pages visited, and time spent on our site.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">How We Use Your Information</h2>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>To provide and maintain our services</li>
                  <li>To respond to your inquiries and requests</li>
                  <li>To send you marketing communications (with your consent)</li>
                  <li>To improve our website and services</li>
                  <li>To comply with legal obligations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Data Protection</h2>
                <p className="text-muted-foreground">
                  We implement appropriate technical and organizational measures to protect your personal 
                  information against unauthorized access, alteration, disclosure, or destruction.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Your Rights</h2>
                <p className="text-muted-foreground">
                  You have the right to access, update, or delete your personal information. 
                  Contact us at info@zawaago.com to exercise these rights.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
                <p className="text-muted-foreground">
                  If you have questions about this Privacy Policy, please contact us at:
                </p>
                <div className="mt-4">
                  <p>Email: info@zawaago.com</p>
                  <p>Phone: +1 (234) 567-890</p>
                  <p>Address: 123 Business Ave, Manhattan, NY 10001</p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}