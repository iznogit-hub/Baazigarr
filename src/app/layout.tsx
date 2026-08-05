import type { Metadata, Viewport } from "next";
import { Orbitron, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

// --- PROVIDERS ---
import { AuthProvider } from "@/lib/context/auth-context";
// REMOVED: import { GameProvider } from "@/store/gameStore"; -> Zustand does not use a Provider wrapper
import { ThemeProvider } from "@/components/theme-provider";
import { SoundProvider } from "@/components/sound-provider";
import { RealtimeProvider } from "@/providers/realtime-provider"; 

// --- GLOBAL UI ---
import { Cursor } from "@/components/ui/cursor"; 
import { CyberContextMenu } from "@/components/ui/cyber-context-menu";

// --- FONTS ---
const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-sans",
  display: "swap",
});

const orbitron = Orbitron({ 
  subsets: ["latin"], 
  variable: "--font-orbitron",
  display: "swap",
});

const mono = JetBrains_Mono({ 
  subsets: ["latin"], 
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Famous Society | Underground Syndicate Arena",
  description: "Play high-stakes card games like never before. Zero downloads. Bankrupt your rivals, claim your turf, and flex your wins. Enter the Syndicate.",
  openGraph: {
    title: "Famous Society | Underground Syndicate Arena",
    description: "The most ruthless underground arena. Play instantly in your browser, steal tokens, and dominate the city leaderboards.",
    url: "https://famous-web.store",
    siteName: "Famous Society",
    images: [
      {
        url: "/opengraph-image.jpg", 
        width: 1200,
        height: 630,
        alt: "Famous Society - Enter the Arena",
      },
    ],
    locale: "en_IN", 
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Famous Society | Underground Syndicate Arena",
    description: "The most ruthless underground arena. Play instantly in your browser, steal tokens, and dominate.",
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
  themeColor: "#020617",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${orbitron.variable} ${mono.variable} font-sans bg-[#030306] text-slate-50 antialiased selection:bg-purple-500/30 selection:text-white overflow-hidden touch-none min-h-[100dvh] w-full`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <SoundProvider>
            <AuthProvider>
              <RealtimeProvider>
                
                <div className="hidden lg:block pointer-events-none fixed inset-0 z-[9999]">
                  <Cursor />
                </div>

                <CyberContextMenu />

                {children}

                <Toaster 
                  position="bottom-right" 
                  toastOptions={{
                    style: {
                      background: 'rgba(3, 3, 6, 0.95)',
                      border: '1px solid rgba(6, 182, 212, 0.4)',
                      boxShadow: '0 0 20px rgba(6, 182, 212, 0.2)',
                      color: 'white',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: '800',
                      fontSize: '12px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      backdropFilter: 'blur(12px)',
                      borderRadius: '0px', 
                    },
                    className: "font-mono tracking-widest"
                  }} 
                />

              </RealtimeProvider>
            </AuthProvider>
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}