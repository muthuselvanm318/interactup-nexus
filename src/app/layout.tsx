import { MotionProvider } from "@/components/MotionProvider";
import { Footer } from "@/components/footer/Footer";
import { BackToTop } from "@/components/navigation/BackToTop";
import { Navbar } from "@/components/navigation/Navbar";
import { SITE_CONFIG } from "@/data/site-config";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "InteractUp — Where Potential Meets Opportunity",
    template: "%s | InteractUp",
  },
  description:
    "National youth-development, public-speaking, leadership, live-project, and entrepreneurship ecosystem connecting students, professionals, colleges, and corporate partners.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "InteractUp",
    title: "InteractUp — Where Potential Meets Opportunity",
    description:
      "Discover opportunities, develop real-world skills, connect with ambitious peers, and turn ideas into meaningful impact.",
    images: [
      {
        url: "/images/interactup/logo.png",
        width: 500,
        height: 500,
        alt: "InteractUp official brand mark",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "InteractUp — Where Potential Meets Opportunity",
    description:
      "Youth-development, public speaking, live projects, and entrepreneurship ecosystem.",
    images: ["/images/interactup/logo.png"],
  },
  icons: {
    icon: "/images/interactup/logo.png",
    apple: "/images/interactup/logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "InteractUp",
    url: SITE_CONFIG.siteUrl,
    logo: `${SITE_CONFIG.siteUrl}/images/interactup/logo.png`,
    description:
      "National youth-development, public-speaking, leadership, live-project, and entrepreneurship ecosystem.",
    sameAs: [
      SITE_CONFIG.officialChannels.linkedin,
      SITE_CONFIG.officialChannels.instagram,
    ],
  };

  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} ${jetbrains.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-soft-white text-ink-dark">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <MotionProvider>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <Footer />
          <BackToTop />
        </MotionProvider>
      </body>
    </html>
  );
}
