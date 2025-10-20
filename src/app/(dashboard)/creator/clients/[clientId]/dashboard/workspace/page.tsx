"use client";

import { useParams } from "next/navigation";
import { WorkspaceManagementMock } from "@/components/services/tasks";

export default function WorkspacePage() {
  const params = useParams();
  const clientId = params.clientId as string;

  return (
    <div className="container mx-auto py-6">
      <WorkspaceManagementMock clientId={clientId} />
    </div>
  );
}
