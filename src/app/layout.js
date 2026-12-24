import { Suspense } from "react";
import { Geist, Geist_Mono, Jost } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "../Homesections/Header.jsx";
import Footer from "../Homesections/Footer.jsx";
import ClientWrapper from "./wraper.jsx";
import EnrollmentPopupGate from "@/components/EnrollmentPopupGate";
import FloatingContactButtons from "@/components/FloatingContactButtons";
import NidadsAssistant from "@/components/NidadsAssistant";
import ScrollToTop from "@/components/ScrollToTop";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
});

export const metadata = {
  verification: {
    google: "p-LDTwKh1RWq4EXjYEnEhRI9bhHhSzmRpcFIbBtABHg",
  },
  robots: {
    index: true,
    follow: true,
    maxSnippet: -1,
    maxVideoPreview: -1,
    maxImagePreview: "large",
  },
  other: {
    Publisher: "Team NIGAPE",
  },
  title: "NIGAPE - GK2 Delhi Institute of Generative AI & Prompt Engineering",
  description: "India-first institute dedicated to Generative AI and Prompt Engineering careers.",
  openGraph: {
    title: "NIGAPE - GK2 Delhi Institute of Generative AI & Prompt Engineering",
    description: "India-first institute dedicated to Generative AI and Prompt Engineering careers.",
    type: "website",
    url: "https://nigape.com",
    siteName: "NIGAPE",
    images: [
      {
        url: "https://nigape.com/Nigapepic/nigape1.png",
        width: 1200,
        height: 630,
        alt: "NIGAPE - GK2 Delhi Institute of Generative AI & Prompt Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NIGAPE - GK2 Delhi Institute of Generative AI & Prompt Engineering",
    description: "India-first institute dedicated to Generative AI and Prompt Engineering careers.",
    images: ["https://nigape.com/Nigapepic/nigape1.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="Publisher" content="Team NIGAPE" />
      </head>

      <body className={`${geist.variable} ${geistMono.variable} ${jost.variable} antialiased`}>
        {/* Google Tag Manager */}
        <Script
          id="gtm-tstxs6l6"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TSTXS6L6');`,
          }}
        />
        {/* Google Tag Manager (GTM-WSRRRM2L) */}
        <Script
          id="gtm-wsrrrm2l"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WSRRRM2L');`,
          }}
        />
        {/* End Google Tag Manager */}
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TSTXS6L6"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {/* Google Tag Manager (noscript) GTM-WSRRRM2L */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WSRRRM2L"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <ClientWrapper>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:rounded-full focus:bg-[#6d28d9] focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
          >
            Skip to main content
          </a>
          <Suspense fallback={null}>
            <ScrollToTop />
          </Suspense>
          <Header />
          <main id="main-content" className="min-w-0 overflow-x-clip">
            {children}
          </main>
          <Suspense fallback={null}>
            <EnrollmentPopupGate />
          </Suspense>
          <Footer />
          <FloatingContactButtons />
          <NidadsAssistant />
        </ClientWrapper>
      </body>
    </html>
  );
}