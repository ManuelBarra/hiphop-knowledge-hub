import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import TrialBanner from "@/components/ui/TrialBanner";
import { SessionProvider } from "@/components/providers/SessionProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { ToastProvider } from "@/components/ui/Toast";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Hip Hop for Life - Tu Guia en la Cultura",
  description: "La mejor guia para aprender y vivir la cultura Hip Hop. Desde el Bronx hasta tu barrio: MCing, DJing, Breaking, Graffiti, Conocimiento y Produccion.",
  keywords: ["hip hop", "guia hip hop", "aprender hip hop", "MCing", "DJing", "breaking", "graffiti", "cultura urbana", "produccion musical", "do for love"],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "HHKH",
  },
  formatDetection: {
    telephone: false,
  },
  other: {
    "mobile-web-app-capable": "yes",
  },
};

export const viewport: Viewport = {
  themeColor: "#a855f7",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        {/* Anti-FOUC: set theme class before React hydrates */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('hhkh-theme');if(!t){t=window.matchMedia('(prefers-color-scheme:light)').matches?'light':'dark'}document.documentElement.className=t;document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.className='dark';document.documentElement.setAttribute('data-theme','dark')}})()`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').then(
                    function(registration) {
                      console.log('SW registered:', registration.scope);
                    },
                    function(err) {
                      console.log('SW registration failed:', err);
                    }
                  );
                });
              }
            `,
          }}
        />
      </head>
      <body
        className={`${inter.variable} antialiased`}
        style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}
      >
        <SessionProvider>
          <ThemeProvider defaultTheme="dark">
            <ToastProvider>
              {/* Custom Cursor */}
              <CustomCursor />

              {/* Scroll Progress */}
              <ScrollProgress />

              {/* Navigation */}
              <Navbar />

              {/* Main Content — padding-top matches fixed navbar height */}
              <main className="relative min-h-screen pt-16 sm:pt-[72px] lg:pt-20">
                <TrialBanner />
                {children}
              </main>

              {/* Footer */}
              <footer className="relative border-t border-[var(--border-subtle)] py-8 sm:py-10 lg:py-12 mt-0">
              <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-12">
                <div className="flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-center lg:justify-between">
                  {/* Brand */}
                  <div className="order-1">
                    <p className="text-[var(--content-primary)] text-xs sm:text-sm font-light tracking-wide mb-1">
                      Hip Hop for Life
                    </p>
                    <p className="text-[var(--content-muted)] text-[10px] sm:text-xs font-light">
                      Peace. Love. Unity. Having Fun.
                    </p>
                  </div>

                  {/* Tagline - Hidden on mobile */}
                  <p className="hidden md:block text-[var(--content-muted)] text-[10px] sm:text-xs font-light order-2 lg:order-2">
                    Preservando la cultura. Guiando el futuro.
                  </p>

                  {/* Links */}
                  <div className="flex items-center gap-4 sm:gap-6 lg:gap-8 order-3">
                    <span className="text-[10px] sm:text-[11px] text-[var(--content-muted)] font-light tracking-wide uppercase hover:text-[var(--content-primary)] transition-colors duration-500 cursor-pointer">
                      Terminos
                    </span>
                    <span className="text-[10px] sm:text-[11px] text-[var(--content-muted)] font-light tracking-wide uppercase hover:text-[var(--content-primary)] transition-colors duration-500 cursor-pointer">
                      Privacidad
                    </span>
                    <span className="text-[10px] sm:text-[11px] text-[var(--content-muted)] font-light tracking-wide uppercase hover:text-[var(--content-primary)] transition-colors duration-500 cursor-pointer">
                      Contacto
                    </span>
                  </div>
                </div>
              </div>
            </footer>
            </ToastProvider>
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
