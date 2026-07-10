export const siteConfig = {
  name: "LUMA Café & Co.",
  shortName: "LUMA",
  description:
    "A luminous all-day café in Kurukshetra for thoughtful coffee, generous plates, and conversations that linger.",
  address:
    "SCO 8, D.D. Complex, Opposite New Bus Stand, Kurukshetra, Haryana 136118",
  landmark: "Opposite New Bus Stand",
  phone: "+91 83030 30322",
  secondaryPhone: "+91 81680 71989",
  email: "hello@lumacafe.co",
  emailIsPlaceholder: true,
  hours: "Every day · 11:15 AM – 10:45 PM",
  instagramHandle: "@lumacafe_kurukshetra",
  instagramUrl: "https://instagram.com/lumacafe_kurukshetra",
  orderUrl: "https://www.zomato.com/kurukshetra/luma-cafe-co-kurukshetra-locality",
  mapUrl: "https://maps.app.goo.gl/AR5rN6tGuxKWRLS1A?g_st=ic",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Luma%20Cafe%20%26%20Co.%2C%20SCO%208%2C%20D.D.%20Complex%2C%20Kurukshetra&output=embed",
  siteUrl: "https://lumacafe.co",
} as const;

export const primaryNavigation = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Our story", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerNavigation = [
  { label: "Menu", href: "/menu" },
  { label: "About LUMA", href: "/about" },
  { label: "The space", href: "/gallery" },
  { label: "Guest notes", href: "/reviews" },
  { label: "What’s on", href: "/events" },
  { label: "Find us", href: "/contact" },
] as const;

export const homeHighlights = [
  { value: "11:15", label: "Doors open daily" },
  { value: "10:45", label: "Last light, every night" },
  { value: "₹1k", label: "A table for two, approx." },
] as const;
