export const siteConfig = {
  name: "Rockfield Engineering",
  tagline: "Industrial Supply & Engineering Solutions",
  description:
    "Zimbabwe's largest specialist distributor of engineering components. Bearings, seals, transmissions, motors and filters — one source for the replacement, resale and OEM markets.",
  url: "https://www.rockfield.co.zw",
  email: "sales@rockfield.co.zw",
  phones: [
    "+263 772 260 937",
    "+263 71 926 0937",
    "+263 772 866 432",
    "+263 785 989 225",
    "+263 746 451 564",
  ],
  address: {
    line1: "12 Bristol Road",
    line2: "Workington, Harare",
    country: "Zimbabwe",
    mapsQuery: "12+Bristol+Road,+Workington,+Harare,+Zimbabwe",
  },
  social: {
    whatsapp: "https://wa.me/263772260937",
    website: "https://www.rockfield.co.zw",
  },
  established: "2014",
  location: "Harare, Zimbabwe",
  regNo: "5143/2014",
  bpn: "200145039",
};

// Derived link helpers — keep contact URLs consistent across components.
export const telHref = (phone: string) => `tel:${phone.replace(/\s+/g, "")}`;
export const mailtoHref = `mailto:${siteConfig.email}`;
export const mapsHref = `https://maps.google.com/?q=${siteConfig.address.mapsQuery}`;

export const navLinks = {
  primary: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/products", label: "Products" },
    { href: "/services", label: "Services" },
  ],
  more: [
    { href: "/industries", label: "Industries" },
    { href: "/brands", label: "Brands" },
    { href: "/testimonials", label: "Testimonials" },
    { href: "/contact", label: "Contact" },
  ],
};

export const footerLinks = {
  quick: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
  products: [
    { label: "Bearings", href: "#products" },
    { label: "Lifting", href: "#products" },
    { label: "Forklifts", href: "#products" },
    { label: "Rigging", href: "#products" },
  ],
  services: [
    { label: "Equipment Supply", href: "#services" },
    { label: "Repairs", href: "#services" },
    { label: "Maintenance", href: "#services" },
    { label: "Technical Support", href: "#services" },
  ],
};

export const seoDefaults = {
  title: {
    default: "Rockfield Engineering | Industrial Supply & Engineering Solutions",
    template: "%s | Rockfield Engineering",
  },
  description:
    "Zimbabwe's largest specialist distributor of engineering components. Bearings, seals, transmissions, motors and filters — one source for the replacement, resale and OEM markets.",
  keywords: [
    "Rockfield Engineering",
    "bearings Zimbabwe",
    "engineering components",
    "SKF",
    "FAG",
    "NSK",
    "Timken",
    "NTN",
    "Fenner",
    "FK Bearings",
    "Challenge",
    "industrial supply Harare",
  ],
  openGraph: {
    type: "website",
    url: "https://www.rockfield.co.zw",
    siteName: "Rockfield Engineering",
    locale: "en_ZW",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large" as const,
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};
