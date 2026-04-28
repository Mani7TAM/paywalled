import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Lock, Zap, BarChart3, Shield } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Nav */}
      <nav className="border-b border-border/40 bg-background/95 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-xl tracking-tight">
            Vault<span className="text-primary">Sell</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">Log in</Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">Get started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 py-24 sm:py-32">
        <Badge variant="secondary" className="mb-6">Now in early access</Badge>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight max-w-3xl leading-tight">
          Sell your digital files.{" "}
          <span className="text-primary">Instantly. Securely.</span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-xl">
          Upload your videos, PDFs, presets, or any file. Set a price. Share your link.
          Buyers pay once and get instant access — no subscriptions, no friction.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link href="/signup?role=CREATOR">
            <Button size="lg" className="gap-2">
              Start selling <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="/signup">
            <Button size="lg" variant="outline">Browse as buyer</Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border/40 bg-muted/30 py-20 px-4">
        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: Lock,
              title: "Secure file delivery",
              desc: "Files are never publicly accessible. Time-limited signed URLs on every download.",
            },
            {
              icon: Zap,
              title: "Instant unlock",
              desc: "Buyers get access the moment payment completes. No manual approval needed.",
            },
            {
              icon: Shield,
              title: "Stripe payments",
              desc: "PCI-compliant checkout. Test mode and live mode. Full webhook handling.",
            },
            {
              icon: BarChart3,
              title: "Creator dashboard",
              desc: "Track sales, earnings, and buyers in one clean dashboard.",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold">{title}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <span>© 2025 VaultSell. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
