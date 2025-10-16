import { CreatorGuard } from "@/components/auth/CreatorGuard";
import { CreatorSidebar } from "@/components/layout/CreatorSidebar";
import { AIChat } from "@/components/ai/AIChat";

export default function CreatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CreatorGuard>
      <div className="min-h-screen bg-gray-50">
        <CreatorSidebar />

        {/* Main content */}
        <div className="pl-64">
          <main className="p-8">{children}</main>
        </div>

        {/* AI Assistant */}
        <AIChat />
      </div>
    </CreatorGuard>
  );
}
