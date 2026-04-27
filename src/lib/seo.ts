/**
 * Shared SEO constants for Little Champion Chess Academy.
 * Centralised so titles, business details, and CTA links stay consistent.
 */
export const SITE_URL = "https://littlechampionchessacademy.co.in";

export const WHATSAPP_JOIN =
  "https://wa.me/918667662606?text=Hello!%20I%20am%20interested%20to%20join";

export const WHATSAPP_DEMO =
  "https://wa.me/918667662606?text=Hi!%20I%27d%20like%20to%20book%20a%20FREE%20demo%20chess%20class.";

export const PHONE_TEL = "tel:+918667662606";

export const ACADEMY_NAME = "Little Champion Chess Academy";

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: ACADEMY_NAME,
  alternateName: "LCCA",
  url: SITE_URL + "/",
  telephone: "+91-8667662606",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Park Road, Carmel High Street, Ponnapa Nadar Colony",
    addressLocality: "Nagercoil",
    addressRegion: "Tamil Nadu",
    postalCode: "629001",
    addressCountry: "IN",
  },
  areaServed: ["Nagercoil", "Kanyakumari", "Suchindram", "Kottaram", "Tamil Nadu"],
  sameAs: [
    "https://www.instagram.com/little_champion_chess_academy/",
    "https://www.facebook.com/share/1QEZRNeBFx/",
    "https://youtube.com/@lcca16",
  ],
};

export const faqJsonLd = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});