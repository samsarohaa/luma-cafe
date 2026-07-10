import type { Metadata, Viewport } from "next";
import "./globals.css";
import { FloatingOrder } from "@/components/FloatingOrder";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SmoothScroll } from "@/components/SmoothScroll";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "LUMA Café & Co. | Coffee, Comfort Food & Late-Light Ambience in Kurukshetra",
    template: "%s | LUMA Café & Co.",
  },
  description: siteConfig.description,
  keywords: [
    "LUMA Café Kurukshetra",
    "best cafe in Kurukshetra",
    "coffee Kurukshetra",
    "pizza pasta Kurukshetra",
    "work friendly cafe Kurukshetra",
    "cafes near new bus stand Kurukshetra",
  ],
  openGraph: {
    title: "LUMA Café & Co.",
    description: siteConfig.description,
    type: "website",
    locale: "en_IN",
    siteName: "LUMA Café & Co.",
    images: [{ url: "/images/luma/gallery/storefront.jpg", width: 1040, height: 1300, alt: "LUMA Café & Co. storefront at night" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "LUMA Café & Co.",
    description: siteConfig.description,
    images: ["/images/luma/gallery/storefront.jpg"],
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#2B1D17",
  colorScheme: "light",
};

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": ["Restaurant", "CafeOrCoffeeShop", "LocalBusiness"],
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.siteUrl,
  image: `${siteConfig.siteUrl}/images/luma/gallery/storefront.jpg`,
  telephone: siteConfig.phone,
  priceRange: "₹₹",
  servesCuisine: ["Coffee", "Café", "Continental", "Pizza", "Pasta", "Asian"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "SCO 8, D.D. Complex, Opposite New Bus Stand",
    addressLocality: "Kurukshetra",
    addressRegion: "Haryana",
    postalCode: "136118",
    addressCountry: "IN",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "11:15",
    closes: "22:45",
  },
  sameAs: [siteConfig.instagramUrl, siteConfig.orderUrl],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        <SiteHeader />
        {children}
        <SiteFooter />
        <FloatingOrder />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }} />
      </body>
    </html>
  );
}
