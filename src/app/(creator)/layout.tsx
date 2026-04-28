import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { CreatorSidebar } from "@/components/creator/sidebar";

export default async function CreatorLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  if (!session) redirect("/login?callbackUrl=/dashboard");
  if (session.user.role !== "CREATOR" && session.user.role !== "ADMIN") {
    redirect("/my-purchases");
  }

  return (
    <div className="flex min-h-screen">
      <CreatorSidebar user={session.user} />
      <main className="flex-1 overflow-auto">
        <div className="max-w-6xl mx-auto px-6 py-8">{children}</div>
      </main>
    </div>
  );
}
