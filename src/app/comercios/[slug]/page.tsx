import { merchants } from "@/data/mock-data";
import { MerchantDetailClient } from "./MerchantDetailClient";

export function generateStaticParams() {
  return merchants.map((merchant) => ({ slug: merchant.slug }));
}

export default function MerchantPage({ params }: { params: { slug: string } }) {
  return <MerchantDetailClient slug={params.slug} />;
}
