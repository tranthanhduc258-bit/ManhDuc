import { BenefitRing } from "@/components/home/BenefitRing";
import { AboutFarm, CommitBand } from "@/components/home/FarmBands";
import { HeroSlider } from "@/components/home/HeroSlider";
import { ProductLines } from "@/components/home/ProductLines";
import { getProduct, products } from "@/data/products";

export default function HomePage() {
  const featured = products.filter((p) => p.featured && p.status === "available").slice(0, 4);
  const cyt = getProduct("chun-yi-tian-loc-4") ?? products[0];
  return (
    <>
      <HeroSlider cytImage={cyt.images[0]} cytAlt={cyt.name} />
      <BenefitRing />
      <ProductLines products={featured} />
      <AboutFarm />
      <CommitBand />
    </>
  );
}
