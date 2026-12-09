export interface Service {
  title: string;
  description: string;
  icon: "design" | "craft" | "deliver" | "care";
}

export const services: Service[] = [
  {
    title: "Interior Consultation",
    description:
      "Complimentary 90-minute session with our design team — space planning, material boards, and 3D visualisations for your project.",
    icon: "design",
  },
  {
    title: "Bespoke Manufacturing",
    description:
      "Every piece is made to order in our Lahore workshop. Custom dimensions, fabrics, and finishes tailored to your brief.",
    icon: "craft",
  },
  {
    title: "White-Glove Delivery",
    description:
      "Nationwide delivery with insured handling, assembly, and placement. Old furniture removal available in major cities.",
    icon: "deliver",
  },
  {
    title: "Lifetime Craft Warranty",
    description:
      "Structural warranty on frames and joinery. Dedicated after-care team for adjustments and refinishing.",
    icon: "care",
  },
];