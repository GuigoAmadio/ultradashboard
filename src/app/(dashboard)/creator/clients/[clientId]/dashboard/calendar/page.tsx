"use client";

import { useParams } from "next/navigation";
import CalendarService from "@/components/services/calendar/CalendarService";

export default function CalendarPage() {
  const params = useParams();
  const clientId = params.clientId as string;

  return <CalendarService clientId={clientId} />;
}
