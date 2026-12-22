import { BenefitRing } from "@/components/home/BenefitRing";
import { AboutFarm, CommitBand } from "@/components/home/FarmBands";
import { HomeHero } from "@/components/home/HomeHero";
import { ProductLines } from "@/components/home/ProductLines";
import { getCatalog } from "@/lib/catalog";

export default async function HomePage() {
  const featured = (await getCatalog()).filter((p) => p.status === "available" && p.featured !== false);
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
