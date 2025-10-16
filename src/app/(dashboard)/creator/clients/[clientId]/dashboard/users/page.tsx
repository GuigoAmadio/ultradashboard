"use client";

import { useParams } from "next/navigation";
import UsersService from "@/components/services/users/UsersService";

export default function UsersPage() {
  const params = useParams();
  const clientId = params.clientId as string;

  return <UsersService clientId={clientId} />;
}
