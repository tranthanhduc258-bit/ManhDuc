import { BenefitRing } from "@/components/home/BenefitRing";
import { AboutFarm, CommitBand } from "@/components/home/FarmBands";
import { HomeHero } from "@/components/home/HomeHero";
import { ProductLines } from "@/components/home/ProductLines";
import { products } from "@/data/products";

export default function HomePage() {
  const featured = products.filter((p) => p.featured && p.status === "available").slice(0, 4);
  return (
    <>
      <HomeHero />
      <BenefitRing />
      <ProductLines products={featured} />
      <AboutFarm />
      <CommitBand />
    </>
  );
}
