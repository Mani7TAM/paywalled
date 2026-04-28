import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="border-b border-border/40 h-16 flex items-center px-6">
        <Link href="/" className="font-bold text-xl tracking-tight">
          Vault<span className="text-primary">Sell</span>
        </Link>
      </nav>
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        {children}
      </div>
    </div>
  );
}
