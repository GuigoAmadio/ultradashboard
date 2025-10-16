"use client";

import { useParams } from "next/navigation";
import EcommerceService from "@/components/services/ecommerce/EcommerceService";

export default function OrdersPage() {
  const params = useParams();
  const clientId = params.clientId as string;

  // Redireciona para a aba de orders do EcommerceService
  return <EcommerceService clientId={clientId} />;
}
