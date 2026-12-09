import { About } from "@/components/home/About";
import { Collections } from "@/components/home/Collections";
import { Contact } from "@/components/home/Contact";
import { ExpoBanner } from "@/components/home/ExpoBanner";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Hero } from "@/components/home/Hero";
import { Reviews } from "@/components/home/Reviews";
import { Services } from "@/components/home/Services";

export default function HomePage() {
  return (
    <>
      <ExpoBanner />
      <Hero />
      <Collections />
      <FeaturedProducts />
      <About />
      <Services />
      <Reviews />
      <Contact />
    </>
  );
}