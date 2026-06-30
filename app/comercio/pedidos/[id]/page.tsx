import { MerchantOrderClient } from "./MerchantOrderClient";

export function generateStaticParams() {
  return [{ id: "demo-order" }, { id: "sample-order" }];
}

export default function MerchantOrderPage({ params }: { params: { id: string } }) {
  return <MerchantOrderClient id={params.id} />;
}
