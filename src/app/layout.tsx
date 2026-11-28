import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Zawaago Consulting | Strategic & Operational Advisory",
  description:
    "Partnering with executive teams to architect operational rigor, scale technology platforms, and deliver measurable commercial growth across global markets.",
  keywords:
    "business consulting, strategic planning, operational excellence, digital transformation, management advisory",
  authors: [{ name: "Zawaago Consulting" }],
  creator: "Zawaago Consulting",
  publisher: "Zawaago Consulting",
  openGraph: {
    title: "Zawaago Consulting | Strategic & Operational Advisory",
    description:
      "Partnering with executive teams to architect operational rigor, scale technology platforms, and deliver measurable commercial growth.",
    url: "https://zawaago.com",
    siteName: "Zawaago Consulting",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zawaago Consulting | Strategic & Operational Advisory",
    description:
      "Strategic planning, operational excellence, and digital architecture for high-growth enterprises.",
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
        className={`${plusJakartaSans.variable} ${manrope.variable} ${jetbrainsMono.variable} antialiased min-h-screen bg-[var(--background)] text-[var(--foreground)]`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 pt-16 lg:pt-20">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
