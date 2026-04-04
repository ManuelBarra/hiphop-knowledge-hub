import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import TrialBanner from "@/components/ui/TrialBanner";
import { SessionProvider } from "@/components/providers/SessionProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { ToastProvider } from "@/components/ui/Toast";
import CookieConsent from "@/components/ui/CookieConsent";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "optional",
});

export const metadata: Metadata = {
  title: {
    default: "Hip Hop for Life",
    template: "%s | Hip Hop for Life",
  },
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
                  navigator.serviceWorker.register('/sw.js');
                });
              }
            `,
          }}
        />
      </head>
      <body
        className={`${inter.variable} antialiased`}
        style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}
        suppressHydrationWarning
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
              <footer className="relative border-t border-[var(--border-subtle)] py-12 sm:py-16 lg:py-20 mt-0">
              <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-12">
                {/* Nav columns */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-16">
                  {/* Aprender */}
                  <div>
                    <h4 className="text-[10px] sm:text-[11px] text-[var(--content-muted)] font-light uppercase tracking-[0.15em] mb-4">Aprender</h4>
                    <ul className="space-y-2.5">
                      <li><Link href="/doforlove" className="text-xs sm:text-sm text-[var(--content-secondary)] font-light hover:text-[var(--content-primary)] transition-colors duration-300">Do It For Love</Link></li>
                      <li><Link href="/doforlove/mcing" className="text-xs sm:text-sm text-[var(--content-secondary)] font-light hover:text-[var(--content-primary)] transition-colors duration-300">MCing</Link></li>
                      <li><Link href="/doforlove/djing" className="text-xs sm:text-sm text-[var(--content-secondary)] font-light hover:text-[var(--content-primary)] transition-colors duration-300">DJing</Link></li>
                      <li><Link href="/doforlove/breaking" className="text-xs sm:text-sm text-[var(--content-secondary)] font-light hover:text-[var(--content-primary)] transition-colors duration-300">Breaking</Link></li>
                      <li><Link href="/doforlove/graffiti" className="text-xs sm:text-sm text-[var(--content-secondary)] font-light hover:text-[var(--content-primary)] transition-colors duration-300">Graffiti</Link></li>
                      <li><Link href="/pricing" className="text-xs sm:text-sm text-[var(--accent)] font-light hover:opacity-70 transition-opacity duration-300">Premium</Link></li>
                    </ul>
                  </div>

                  {/* Practicar */}
                  <div>
                    <h4 className="text-[10px] sm:text-[11px] text-[var(--content-muted)] font-light uppercase tracking-[0.15em] mb-4">Practicar</h4>
                    <ul className="space-y-2.5">
                      <li><Link href="/tools/freestyle" className="text-xs sm:text-sm text-[var(--content-secondary)] font-light hover:text-[var(--content-primary)] transition-colors duration-300">Freestyle Trainer</Link></li>
                      <li><Link href="/tools/bar-counter" className="text-xs sm:text-sm text-[var(--content-secondary)] font-light hover:text-[var(--content-primary)] transition-colors duration-300">Contador de Barras</Link></li>
                      <li><Link href="/graffiti" className="text-xs sm:text-sm text-[var(--content-secondary)] font-light hover:text-[var(--content-primary)] transition-colors duration-300">Graffiti Canvas</Link></li>
                      <li><Link href="/tools/machines" className="text-xs sm:text-sm text-[var(--content-secondary)] font-light hover:text-[var(--content-primary)] transition-colors duration-300">Máquinas</Link></li>
                      <li><Link href="/games" className="text-xs sm:text-sm text-[var(--content-secondary)] font-light hover:text-[var(--content-primary)] transition-colors duration-300">Juegos</Link></li>
                    </ul>
                  </div>

                  {/* Conectar */}
                  <div>
                    <h4 className="text-[10px] sm:text-[11px] text-[var(--content-muted)] font-light uppercase tracking-[0.15em] mb-4">Conectar</h4>
                    <ul className="space-y-2.5">
                      <li><Link href="/blog" className="text-xs sm:text-sm text-[var(--content-secondary)] font-light hover:text-[var(--content-primary)] transition-colors duration-300">Blog</Link></li>
                      <li><Link href="/leaderboard" className="text-xs sm:text-sm text-[var(--content-secondary)] font-light hover:text-[var(--content-primary)] transition-colors duration-300">Ranking</Link></li>
                      <li><Link href="/crews" className="text-xs sm:text-sm text-[var(--content-secondary)] font-light hover:text-[var(--content-primary)] transition-colors duration-300">Crews</Link></li>
                      <li><Link href="/hiphop-heads" className="text-xs sm:text-sm text-[var(--content-secondary)] font-light hover:text-[var(--content-primary)] transition-colors duration-300">Hip Hop Heads</Link></li>
                      <li><Link href="/contacto" className="text-xs sm:text-sm text-[var(--content-secondary)] font-light hover:text-[var(--content-primary)] transition-colors duration-300">Contacto</Link></li>
                    </ul>
                  </div>

                  {/* Legal */}
                  <div>
                    <h4 className="text-[10px] sm:text-[11px] text-[var(--content-muted)] font-light uppercase tracking-[0.15em] mb-4">Legal</h4>
                    <ul className="space-y-2.5">
                      <li><Link href="/terminos" className="text-xs sm:text-sm text-[var(--content-secondary)] font-light hover:text-[var(--content-primary)] transition-colors duration-300">Términos</Link></li>
                      <li><Link href="/privacidad" className="text-xs sm:text-sm text-[var(--content-secondary)] font-light hover:text-[var(--content-primary)] transition-colors duration-300">Privacidad</Link></li>
                      <li><Link href="/sello" className="text-xs sm:text-sm text-[var(--content-secondary)] font-light hover:text-[var(--content-primary)] transition-colors duration-300">Sello</Link></li>
                    </ul>
                  </div>
                </div>

                {/* Bottom bar */}
                <div className="pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <p className="text-[var(--content-primary)] text-xs sm:text-sm font-light tracking-wide">
                      Hip Hop <span className="text-[var(--accent)]">for Life</span>
                    </p>
                    <p className="text-[var(--content-muted)] text-[10px] sm:text-xs font-light mt-1">
                      Peace. Love. Unity. Having Fun.
                    </p>
                  </div>
                  <p className="text-[var(--content-muted)] text-[10px] font-light">
                    © {new Date().getFullYear()} Hip Hop For Life. Preservando la cultura.
                  </p>
                </div>
              </div>
            </footer>
              <CookieConsent />
            </ToastProvider>
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
