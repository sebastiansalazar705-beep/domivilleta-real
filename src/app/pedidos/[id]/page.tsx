import { OrderDetailClient } from "./OrderDetailClient";

export function generateStaticParams() {
  return [{ id: "demo-order" }, { id: "sample-order" }];
}

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  return <OrderDetailClient id={params.id} />;
}
