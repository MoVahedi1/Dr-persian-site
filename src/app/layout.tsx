import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
import { AccessibilityProvider } from "@/components/accessibility-provider";
import { securityHeaders, cspHeader } from "@/lib/security";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "مرکز تخصصی پوست، مو، لیزر و زیبایی دکتر | رزرو آنلاین نوبت",
  description: "مرکز تخصصی پوست، مو، لیزر و زیبایی با جدیدترین تجهیزات روز دنیا. خدمات جوانسازی پوست، لیزر موهای زائد، تزریق ژل و بوتاکس با کادر پزشکی مجرب. رزرو آنلاین نوبت با بهترین قیمت.",
  keywords: [
    "پوست و زیبایی",
    "لیزر موهای زائد",
    "جوانسازی پوست",
    "تزریق ژل",
    "بوتاکس",
    "میکروپیگمنتیشن",
    "درمان آکنه",
    "لک صورت",
    "کلینیک زیبایی",
    "پزشک متخصص پوست"
  ],
  authors: [{ name: "مرکز تخصصی پوست و زیبایی" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "مرکز تخصصی پوست، مو، لیزر و زیبایی | زیبایی شما، تخصص ماست",
    description: "با جدیدترین تجهیزات روز دنیا و کادر پزشکی مجرب، زیبایی و جوانی پوست شما را تضمین می‌کنیم",
    url: "https://your-clinic.com",
    siteName: "مرکز تخصصی پوست و زیبایی",
    type: "website",
    locale: "fa_IR",
  },
  twitter: {
    card: "summary_large_image",
    title: "مرکز تخصصی پوست، مو، لیزر و زیبایی",
    description: "زیبایی شما، تخصص ماست - رزرو آنلاین نوبت",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "name": "مرکز تخصصی پوست، مو، لیزر و زیبایی",
    "description": "مرکز تخصصی پوست، مو، لیزر و زیبایی با جدیدترین تجهیزات روز دنیا. خدمات جوانسازی پوست، لیزر موهای زائد، تزریق ژل و بوتاکس با کادر پزشکی مجرب.",
    "url": "https://your-clinic.com",
    "telephone": "021-88000000",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "بلوار آفریقا، نبش خیابان نادری، پلاک ۱۲۳",
      "addressLocality": "تهران",
      "addressCountry": "IR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "35.8018",
      "longitude": "51.4268"
    },
    "openingHours": [
      "Sa-Th 09:00-20:00",
      "Fr 09:00-18:00"
    ],
    "priceRange": "$$",
    "sameAs": [
      "https://www.instagram.com/clinic",
      "https://www.facebook.com/clinic"
    ]
  };

  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <meta httpEquiv="Content-Security-Policy" content={cspHeader} />
        {Object.entries(securityHeaders).map(([key, value]) => (
          <meta key={key} httpEquiv={key} content={value} />
        ))}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#f5a624" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body
        className={`${inter.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <AccessibilityProvider>
            {children}
            <Toaster />
          </AccessibilityProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
