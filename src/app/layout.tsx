import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zawaago - Strategic Business Consulting",
  description: "Transform your business with innovative strategies, operational excellence, and digital transformation. Zawaago Consulting partners with businesses across industries to drive sustainable growth.",
  keywords: "business consulting, strategic planning, operational excellence, digital transformation, management consulting",
  authors: [{ name: "Zawaago Consulting" }],
  creator: "Zawaago Consulting",
  publisher: "Zawaago Consulting",
  openGraph: {
    title: "Zawaago - Strategic Business Consulting",
    description: "Transform your business with innovative strategies and operational excellence.",
    url: "https://zawaago.com",
    siteName: "Zawaago Consulting",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zawaago - Strategic Business Consulting",
    description: "Transform your business with innovative strategies and operational excellence.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
