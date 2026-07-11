import { initialServiceRequests } from "@/data/mock-data";
import { ServiceRequestClient } from "./ServiceRequestClient";

export function generateStaticParams() {
  return [...initialServiceRequests.map((request) => ({ id: request.id })), { id: "demo-service" }];
}

export default function ServiceRequestPage({ params }: { params: { id: string } }) {
  return <ServiceRequestClient id={params.id} />;
}

