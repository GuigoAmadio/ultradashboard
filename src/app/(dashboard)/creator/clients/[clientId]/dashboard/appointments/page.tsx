"use client";

import { useParams } from "next/navigation";
import AppointmentsService from "@/components/services/appointments/AppointmentsService";

export default function AppointmentsPage() {
  const params = useParams();
  const clientId = params.clientId as string;

  return <AppointmentsService clientId={clientId} />;
}
