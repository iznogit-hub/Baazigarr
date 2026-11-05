import type { Metadata, Viewport } from "next";
import { Josefin_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

import Script from "next/script";

// --- PROVIDERS ---
import { AuthProvider } from "@/lib/context/auth-context";
import { LanguageProvider } from "@/lib/context/language-context";
import { ThemeProvider } from "@/components/theme-provider";
import { PerformanceProvider } from "@/lib/performance/PerformanceContext";

import { SoundProvider } from "@/components/sound-provider";
import { RealtimeProvider } from "@/providers/realtime-provider";

// --- GLOBAL UI ---
import { Cursor } from "@/components/ui/cursor";
import { CyberContextMenu } from "@/components/ui/cyber-context-menu";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import { LandscapeOrientationLock } from "@/components/layout/LandscapeOrientationLock";

// --- FONTS ---
// Josefin Sans: closest Google Fonts match to Kozuki Gothic geometric sans
const josefin = Josefin_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["100", "300", "400", "600", "700"],
  display: "swap",
});

// Kozuki-style display variant (Josefin Slab-style weight)
const josefinDisplay = Josefin_Sans({
  subsets: ["latin"],
  variable: "--font-orbitron", // kept same CSS var for compatibility
  weight: ["700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://famous-web.store"),
  title: "My Demon Idol: Iron Legacy | 2D Anime Action Fighter",
  description:
    "Command the 5-Tier Occult Squad and unleash 1080p Sakuga Beat-Drop Combos with Kai: The Fool (Arcana 0) against rogue Shikigami idol bosses. Enter My Demon Idol: Iron Legacy.",
  openGraph: {
    title: "My Demon Idol: Iron Legacy | 2D Anime Action Fighter",
    description:
      "Command the 5-Tier Occult Squad and unleash 1080p Sakuga Beat-Drop Combos with Kai: The Fool (Arcana 0) against rogue Shikigami idol bosses.",
    url: "https://famous-web.store",
    siteName: "My Demon Idol: Iron Legacy",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "My Demon Idol: Iron Legacy — 2D Anime Action Fighter",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "My Demon Idol: Iron Legacy | 2D Anime Action Fighter",
    description:
      "Command the 5-Tier Occult Squad and unleash 1080p Sakuga Beat-Drop Combos with Kai: The Fool (Arcana 0).",
    images: ["/opengraph-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#070A10",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${josefin.variable} ${josefinDisplay.variable} ${mono.variable} font-sans bg-background text-foreground antialiased selection:bg-[#00F0FF]/20 selection:text-white overflow-hidden touch-none min-h-[100dvh] w-full transition-colors duration-300`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3080380027324783"
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
          <SoundProvider>
            <LanguageProvider>
              <AuthProvider>
                <AnalyticsTracker />
                <RealtimeProvider>


                <div className="hidden lg:block pointer-events-none fixed inset-0 z-[9999]">
                  <Cursor />
                </div>

                <CyberContextMenu />

                <PerformanceProvider>
                  <LandscapeOrientationLock>
                    {children}
                  </LandscapeOrientationLock>
                </PerformanceProvider>

                <Toaster
                  position="bottom-right"
                  toastOptions={{
                    style: {
                      background: "rgba(8, 5, 8, 0.96)",
                      border: "1px solid rgba(0,240,255,0.3)",
                      boxShadow: "0 0 20px rgba(0,240,255,0.15)",
                      color: "#faf0f4",
                      fontFamily: "var(--font-sans)",
                      fontWeight: "700",
                      fontSize: "11px",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      backdropFilter: "blur(16px)",
                      borderRadius: "2px",
                    },
                    className: "font-sans tracking-widest",
                  }}
                />

              </RealtimeProvider>
            </AuthProvider>
          </LanguageProvider>
        </SoundProvider>

        </ThemeProvider>
      </body>
    </html>
  );
}