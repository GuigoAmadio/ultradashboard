"use client";

import { useParams } from "next/navigation";
import EcommerceService from "@/components/services/ecommerce/EcommerceService";

export default function EcommercePage() {
  const params = useParams();
  const clientId = params.clientId as string;

  return <EcommerceService clientId={clientId} />;
}
