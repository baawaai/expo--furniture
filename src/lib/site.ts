export const siteConfig = {
  name: "Regalia Home Furnishings",
  tagline: "Crafted for Distinguished Living",
  description:
    "Pakistan's premier luxury furniture house — bespoke sofas, beds, dining collections, and curated home décor. Showroom at Expo Centre Lahore.",
  url: "https://regalia-home-demo.baawaai.com",
  phone: "+92 42 3578 4200",
  phoneHref: "tel:+924235784200",
  email: "concierge@regaliahome.pk",
  address: "Hall 2, Expo Centre Lahore, Abdul Mateen Chowk, Johar Town",
  city: "Lahore, Punjab",
  whatsapp: "923001234567",
  whatsappMessage:
    "Hello Regalia Home Furnishings, I visited your website at the Pakistan Lifestyle Furniture Expo and would like to inquire about your collections.",
  established: "1998",
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
  },
  baawaai: {
    label: "Website Demo by Baawaai",
    url: "https://www.baawaai.com/",
  },
  expo: {
    name: "Pakistan Lifestyle Furniture Expo",
    dates: "11–13 December 2026",
    venue: "Expo Centre Lahore",
    url: "https://www.plfe.com.pk/",
  },
} as const;

export function whatsappInquiryLink(message?: string) {
  const text = encodeURIComponent(
    message ?? siteConfig.whatsappMessage
  );
  return `https://wa.me/${siteConfig.whatsapp}?text=${text}`;
}

export function whatsappProductLink(productName: string, productSlug: string) {
  const text = encodeURIComponent(
    `Hello Regalia, I'm interested in the *${productName}*. Product: ${siteConfig.url}/products/${productSlug}`
  );
  return `https://wa.me/${siteConfig.whatsapp}?text=${text}`;
}

export function formatPrice(pkr: number) {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(pkr);
}