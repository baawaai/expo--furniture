import type { Metadata } from "next";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { products } from "@/data/products";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shop All Furniture",
  description: `Browse ${siteConfig.name} sofas, beds, dining tables, office furniture, and décor — available for inquiry and bespoke orders.`,
};

export default function ProductsPage() {
  return (
    <div className="bg-cream pt-28 pb-20 md:pt-32 md:pb-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Shop"
          title="The complete catalogue"
          description="Prices shown in PKR. Finishes and dimensions can be tailored — inquire for hospitality pricing and trade accounts."
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}