export type CategorySlug =
  | "sofas"
  | "beds"
  | "dining-tables"
  | "chairs"
  | "office-furniture"
  | "home-decor";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
}

export interface Product {
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  shortDescription: string;
  description: string;
  image: string;
  gallery: string[];
  materials: string[];
  dimensions: string;
  leadTime: string;
  featured?: boolean;
  badge?: string;
}

export const categories: Category[] = [
  {
    slug: "sofas",
    name: "Sofas & Sectionals",
    description:
      "Hand-upholstered silhouettes in Italian linen, bouclé, and full-grain leather.",
    image:
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200&h=1500&fit=crop",
  },
  {
    slug: "beds",
    name: "Beds & Suites",
    description:
      "Master suites with solid walnut frames, upholstered headboards, and integrated storage.",
    image:
      "https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=1200&h=1500&fit=crop",
  },
  {
    slug: "dining-tables",
    name: "Dining Tables",
    description:
      "Statement dining tables in reclaimed teak, marble inlay, and brushed brass accents.",
    image:
      "https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1200&h=1500&fit=crop",
  },
  {
    slug: "chairs",
    name: "Chairs & Seating",
    description:
      "Sculptural dining chairs, accent armchairs, and lounge seating for every room.",
    image:
      "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1200&h=1500&fit=crop",
  },
  {
    slug: "office-furniture",
    name: "Office Furniture",
    description:
      "Executive desks, ergonomic seating, and meeting-room collections for modern workplaces.",
    image:
      "https://images.pexels.com/photos/1497307/pexels-photo-1497307.jpeg?auto=compress&cs=tinysrgb&w=1200&h=1500&fit=crop",
  },
  {
    slug: "home-decor",
    name: "Home Décor",
    description:
      "Mirrors, lighting, rugs, and curated accessories to complete your interiors.",
    image:
      "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1200&h=1500&fit=crop",
  },
];

export const products: Product[] = [
  {
    slug: "milano-linen-sectional",
    name: "Milano Linen Sectional",
    category: "sofas",
    price: 485000,
    shortDescription: "Modular L-shape with feather-wrapped cushions and oak base.",
    description:
      "The Milano sectional balances architectural lines with sink-in comfort. Each module is bench-made in our Lahore atelier with kiln-dried hardwood, eight-way hand-tied suspension, and removable slipcovers in Belgian washed linen. Configurable for left or right chaise layouts.",
    image:
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200&h=1500&fit=crop",
    gallery: [
      "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=1200&h=1200&fit=crop",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=80",
      "https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=1200&h=1200&fit=crop",
    ],
    materials: ["Belgian linen", "Solid oak base", "High-resilience foam"],
    dimensions: "320 × 180 × 85 cm (configurable)",
    leadTime: "6–8 weeks bespoke",
    featured: true,
    badge: "Expo Showcase",
  },
  {
    slug: "heritage-chesterfield-sofa",
    name: "Heritage Chesterfield",
    category: "sofas",
    price: 395000,
    shortDescription: "Deep-buttoned full-grain leather in cognac with rolled arms.",
    description:
      "A timeless Chesterfield reinterpreted for contemporary Pakistani homes. Vegetable-tanned leather develops a rich patina over time. Hand-tufted by master upholsterers with traditional horsehair padding layers.",
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1551298370-9d6d4618452b?w=1200&q=80",
      "https://images.unsplash.com/photo-1540574163026-d643ea20ade2?w=1200&q=80",
    ],
    materials: ["Full-grain leather", "Beech hardwood frame"],
    dimensions: "220 × 95 × 78 cm",
    leadTime: "8–10 weeks",
    featured: true,
  },
  {
    slug: "sultan-upholstered-bed",
    name: "Sultan Upholstered Bed",
    category: "beds",
    price: 312000,
    shortDescription: "Winged headboard in performance velvet with hidden storage.",
    description:
      "Inspired by Mughal arch motifs, the Sultan bed features a gently curved wing headboard, whisper-quiet hydraulic storage, and a slatted base compatible with premium mattress partners.",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&q=80",
    ],
    materials: ["Walnut veneer", "Performance velvet", "Hydraulic lift"],
    dimensions: "King 200 × 200 cm",
    leadTime: "5–7 weeks",
    featured: true,
    badge: "Best Seller",
  },
  {
    slug: "aria-platform-bed",
    name: "Aria Platform Bed",
    category: "beds",
    price: 268000,
    shortDescription: "Low-profile solid teak platform with integrated night ledges.",
    description:
      "Minimalist platform bed crafted from sustainably sourced teak. Floating aesthetic with recessed LED optional lighting and seamless joinery — no visible hardware.",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80",
    ],
    materials: ["Solid teak", "Natural oil finish"],
    dimensions: "Queen 160 × 200 cm",
    leadTime: "4–6 weeks",
  },
  {
    slug: "regalia-marble-dining-table",
    name: "Regalia Marble Dining Table",
    category: "dining-tables",
    price: 548000,
    shortDescription: "Carrara marble top on sculpted walnut trestle base.",
    description:
      "Seats eight comfortably. Book-matched marble slab with eased edges, supported by a hand-carved trestle in American walnut with brushed brass inlay strips.",
    image:
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=1200&q=80",
      "https://images.unsplash.com/photo-1602874801006-c1e0b4ee3b6e?w=1200&q=80",
    ],
    materials: ["Carrara marble", "American walnut", "Brass inlay"],
    dimensions: "240 × 100 × 76 cm",
    leadTime: "10–12 weeks",
    featured: true,
    badge: "New Arrival",
  },
  {
    slug: "farmhouse-oak-table",
    name: "Farmhouse Oak Extension Table",
    category: "dining-tables",
    price: 385000,
    shortDescription: "Extendable reclaimed oak table with butterfly leaf mechanism.",
    description:
      "From intimate dinners to Eid gatherings — extends from six to ten seats with a smooth concealed leaf. Live-edge detailing optional on request.",
    image:
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=1200&q=80",
    ],
    materials: ["Reclaimed oak", "Steel butterfly mechanism"],
    dimensions: "180–260 × 95 × 78 cm",
    leadTime: "7–9 weeks",
  },
  {
    slug: "sculpt-walnut-dining-chair",
    name: "Sculpt Walnut Dining Chair",
    category: "chairs",
    price: 68000,
    shortDescription: "Ergonomic curved back in steam-bent walnut with leather seat.",
    description:
      "Sold individually or in sets of six. Stackable guard pads included. Complements both modern and classic dining tables.",
    image:
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=1200&q=80",
    ],
    materials: ["Steam-bent walnut", "Aniline leather seat"],
    dimensions: "48 × 54 × 88 cm",
    leadTime: "3–4 weeks",
  },
  {
    slug: "lounge-accent-chair",
    name: "Lahore Lounge Accent Chair",
    category: "chairs",
    price: 125000,
    shortDescription: "Swivel barrel chair in bouclé with brushed brass base.",
    description:
      "A conversation starter for living rooms and hotel lobbies. 360° quiet swivel, contract-grade construction available for hospitality projects.",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80",
    ],
    materials: ["Bouclé upholstery", "Brass swivel base"],
    dimensions: "78 × 82 × 76 cm",
    leadTime: "4–5 weeks",
    featured: true,
  },
  {
    slug: "executive-walnut-desk",
    name: "Executive Walnut Desk",
    category: "office-furniture",
    price: 298000,
    shortDescription: "Cable-managed executive desk with leather inset and filing pedestal.",
    description:
      "Designed for C-suite offices and home studies. Soft-close drawers, integrated wireless charging pad recess, and optional matching credenza.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&q=80",
    ],
    materials: ["American walnut", "Leather desk inset"],
    dimensions: "180 × 80 × 76 cm",
    leadTime: "6–8 weeks",
  },
  {
    slug: "ergo-conference-chair",
    name: "Ergo Conference Chair",
    category: "office-furniture",
    price: 89000,
    shortDescription: "Mesh-back ergonomic chair with aluminum base — 8-hour comfort.",
    description:
      "BIFMA-rated for commercial use. Adjustable lumbar, 4D armrests, and synchronised tilt for boardrooms and coworking spaces.",
    image:
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
    ],
    materials: ["Breathable mesh", "Die-cast aluminum"],
    dimensions: "Adjustable height 42–52 cm seat",
    leadTime: "2–3 weeks",
  },
  {
    slug: "brass-arch-floor-mirror",
    name: "Brass Arch Floor Mirror",
    category: "home-decor",
    price: 95000,
    shortDescription: "Full-length arched mirror in hand-finished antique brass.",
    description:
      "Statement piece for entryways and dressing rooms. Anti-shatter backing, felt floor protectors, and optional wall-mount kit.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80",
    ],
    materials: ["Antique brass frame", "Bevelled glass"],
    dimensions: "180 × 70 cm",
    leadTime: "2–3 weeks",
  },
  {
    slug: "hand-knotted-wool-rug",
    name: "Hand-Knotted Wool Rug",
    category: "home-decor",
    price: 185000,
    shortDescription: "Pakistani hand-knotted rug in muted ivory and walnut tones.",
    description:
      "Woven by certified artisans in Punjab using New Zealand wool. Low pile, suited for under dining tables and living areas. Custom sizing available.",
    image:
      "https://images.unsplash.com/photo-1600166898405-da9535204843?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80",
    ],
    materials: ["New Zealand wool", "Cotton foundation"],
    dimensions: "300 × 240 cm",
    leadTime: "12–16 weeks bespoke",
    featured: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return products.filter((p) => p.category === category);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}