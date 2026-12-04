import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
  preload: true,
});
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTopWrapper from "@/components/ScrollToTopWrapper";
import WebVitalsTracker from "@/components/WebVitalsTracker";
import { MobileMenuProvider } from "@/components/MobileMenuProvider";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#0B3D24",
  viewportFit: "cover",
  interactiveWidget: "resizes-visual",
};

export const metadata: Metadata = {
  metadataBase: new URL('https://win804-game.com.pk'),
  title: {
    default: "Win804 Game Pakistan APK Download – Play & Win Real Cash 2026",
    template: "%s | Win804 Game"
  },
  description: "Download Win804 Game APK for Android in Pakistan. Play slots, cards and live games, deposit with JazzCash & EasyPaisa, claim lucky-wheel bonuses, and withdraw real cash. Join 800K+ players!",
  keywords: [
    "Win804 Game",
    "Win804 Game download",
    "Win804 Game app",
    "Win804 Game apk",
    "Win804 Game pakistan",
    "Win804 Game online",
    "download Win804 Game",
    "Win804 Game real money",
    "Win804 Game JazzCash",
    "Win804 Game EasyPaisa",
    "Win804 Game login",
    "Win804 Game register",
    "Win804 Game bonus",
    "Win804 Game lucky wheel",
    "Win804 Game withdrawal",
    "how to play Win804 Game",
    "Win804 Game 2026",
    "Teen Patti game Pakistan",
    "Android earning app Pakistan",
    "JazzCash gaming",
    "EasyPaisa gaming",
    "real money games Pakistan",
    "best earning app Pakistan",
    "Dragon vs Tiger online"
  ],
  authors: [{ name: "Win804 Editorial" }],
  creator: "Win804 Game",
  publisher: "Win804 Game",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon', sizes: 'any' },
      { url: '/favicon.png', type: 'image/png', sizes: '512x512' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: [
      { url: '/favicon.ico', type: 'image/x-icon' },
    ],
  },
  verification: {
    google: "8a7c21f6e90a89ef",
  },
  alternates: {
    canonical: "https://win804-game.com.pk",
  },
  openGraph: {
    title: "Win804 Game Pakistan APK Download – Play & Win Real Cash 2026",
    description: "Download Win804 Game APK for Pakistan. JazzCash & EasyPaisa deposits, lucky-wheel bonuses, and real cash withdrawals. Join 800K+ players!",
    url: "https://win804-game.com.pk",
    siteName: "Win804 Game",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://win804-game.com.pk/feature/og-image.webp",
        width: 1202,
        height: 1308,
        alt: "Win804 Game - Play and win real cash in Pakistan",
      },
      {
        url: "https://win804-game.com.pk/feature/og-image-square.webp",
        width: 1202,
        height: 1308,
        alt: "Win804 Game - Official Android APK guide",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Win804 Game Pakistan APK Download – Play & Win Real Cash 2026",
    description: "Download Win804 Game APK for Pakistan. JazzCash & EasyPaisa deposits, lucky-wheel bonuses, and real cash withdrawals. Join 800K+ players!",
    creator: "@win804game",
    images: [
      {
        url: "https://win804-game.com.pk/feature/twitter-card.webp",
        width: 1202,
        height: 1308,
        alt: "Win804 Game - Play and win real cash in Pakistan",
      }
    ],
  },
  applicationName: "Win804 Game",
  category: "Gaming",
  classification: "Real Money Gaming Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black" />
        <link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="any" />
        <link rel="icon" href="/favicon.png" type="image/png" sizes="512x512" />
        <link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192" />
        <link rel="shortcut icon" href="/favicon.ico" type="image/x-icon" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        
        {/* Preconnect to external domains for faster loading */}
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        
        {/* Google Analytics - only load if GA ID is set in env (use NEXT_PUBLIC_GA_MEASUREMENT_ID) */}
        {typeof process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID === 'string' &&
         process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID &&
         !/^G-XXXXXXXXXX$/i.test(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
              strategy="lazyOnload"
            />
            <Script id="google-analytics" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}', {
                  page_path: window.location.pathname,
                  send_page_view: false,
                  transport_type: 'beacon'
                });
              `}
            </Script>
          </>
        )}
      </head>
      <body
        className={`${poppins.className} antialiased bg-primary text-white min-h-screen flex flex-col`}
        suppressHydrationWarning
      >
        <div className="win804-atmosphere" aria-hidden="true">
          <div className="win804-atmosphere__base" />
          <div className="win804-atmosphere__clouds" />
          <div className="win804-atmosphere__mist" />
          <div className="win804-atmosphere__glow" />
          <div className="win804-atmosphere__noise" />
        </div>
        <MobileMenuProvider>
          <Header />
          <main className="relative z-10">
          {children}
          </main>
          <Footer />
          <ScrollToTopWrapper />
        </MobileMenuProvider>
        <WebVitalsTracker />
        
        {/* Structured data for Organization */}
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Win804 Game",
              "url": "https://win804-game.com.pk",
              "logo": "https://win804-game.com.pk/win804-game-header-logo.webp",
              "description": "Win804 Game is a Pakistan-focused real cash gaming app with slots, cards, fishing and live-style rooms, JazzCash and EasyPaisa support, and promo tools for Android players.",
              "sameAs": [
                "https://www.facebook.com/share/1BzcSyaXZo/?mibextid=wwXIfr",
                "https://twitter.com/win804game"
              ]
            })
          }}
        />
        
        {/* Structured data for SoftwareApplication */}
        <Script
          id="app-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "Win804 Game",
              "operatingSystem": "Android",
              "applicationCategory": "GameApplication",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "PKR"
              },
              
            })
          }}
        />
      </body>
    </html>
  );
}
