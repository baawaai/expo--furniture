export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  project: string;
}

export const reviews: Review[] = [
  {
    id: "1",
    name: "Amina & Farhan Rashid",
    location: "DHA Lahore",
    rating: 5,
    text: "Regalia transformed our penthouse living room. The Milano sectional arrived exactly as promised — impeccable tailoring and white-glove installation.",
    project: "Full living room commission",
  },
  {
    id: "2",
    name: "Hospitality Group — Pearl Continental",
    location: "Lahore",
    rating: 5,
    text: "We sourced lobby seating and suite beds for a renovation. Their contract team understood timelines and delivered consistent quality across 40+ rooms.",
    project: "Hospitality refurbishment",
  },
  {
    id: "3",
    name: "Sara Malik",
    location: "Gulberg III",
    rating: 5,
    text: "The marble dining table is the centrepiece of our home. Guests always ask where we commissioned it. Worth every rupee.",
    project: "Dining room suite",
  },
  {
    id: "4",
    name: "Arif Textiles",
    location: "Faisalabad",
    rating: 5,
    text: "Executive desks and conference chairs for our new headquarters. Professional, responsive, and the walnut finish is outstanding.",
    project: "Corporate office fit-out",
  },
];