"use client";

import { useParams } from "next/navigation";
import { TasksServiceMock } from "@/components/services/tasks";

export default function TasksPage() {
  const params = useParams();
  const clientId = params.clientId as string;

  return (
    <div className="container mx-auto py-6">
      <TasksServiceMock clientId={clientId} />
    </div>
  );
}
