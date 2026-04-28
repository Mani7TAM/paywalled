"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  LayoutDashboard,
  Upload,
  Link2,
  BarChart3,
  LogOut,
  Settings,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/uploads", label: "My Files", icon: Upload },
  { href: "/dashboard/links", label: "Paid Links", icon: Link2 },
  { href: "/dashboard/sales", label: "Sales", icon: BarChart3 },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

type User = { name?: string | null; email: string };

export function CreatorSidebar({ user }: { user: User }) {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-border/40 flex flex-col shrink-0 sticky top-0 h-screen">
      <div className="h-16 flex items-center px-6 border-b border-border/40">
        <Link href="/" className="font-bold text-lg tracking-tight">
          Vault<span className="text-primary">Sell</span>
        </Link>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href}>
            <span
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                pathname === href
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </span>
          </Link>
        ))}
      </nav>

      <div className="px-4 pb-4">
        <Separator className="mb-4" />
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="w-8 h-8">
            <AvatarFallback className="text-xs">
              {user.name?.[0]?.toUpperCase() ?? user.email[0].toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user.name ?? "Creator"}</p>
            <p className="text-xs text-muted-foreground truncate">{user.email}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start gap-2 text-muted-foreground"
          onClick={() => signOut({ callbackUrl: "/" })}
        >
          <LogOut className="w-4 h-4" /> Sign out
        </Button>
      </div>
    </aside>
  );
}
