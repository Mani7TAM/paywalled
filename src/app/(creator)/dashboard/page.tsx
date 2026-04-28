import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, FileText, ShoppingCart, TrendingUp } from "lucide-react";

export default async function DashboardPage() {
  const session = await auth();
  if (!session) return null;

  const [contentCount, payments] = await Promise.all([
    db.contentItem.count({
      where: { creatorId: session.user.id, status: "ACTIVE" },
    }),
    db.payment.findMany({
      where: {
        contentItem: { creatorId: session.user.id },
        status: "SUCCEEDED",
      },
      select: { amountCents: true, createdAt: true },
    }),
  ]);

  const totalEarnings = payments.reduce(
    (sum: number, p: { amountCents: number }) => sum + p.amountCents,
    0
  );
  const thisMonthPayments = payments.filter(
    (p: { createdAt: Date }) => p.createdAt >= new Date(new Date().setDate(1))
  );
  const thisMonthEarnings = thisMonthPayments.reduce(
    (sum: number, p: { amountCents: number }) => sum + p.amountCents,
    0
  );

  const stats = [
    {
      label: "Total earnings",
      value: `$${(totalEarnings / 100).toFixed(2)}`,
      icon: DollarSign,
      sub: "All time",
    },
    {
      label: "This month",
      value: `$${(thisMonthEarnings / 100).toFixed(2)}`,
      icon: TrendingUp,
      sub: `${thisMonthPayments.length} sales`,
    },
    {
      label: "Total sales",
      value: payments.length.toString(),
      icon: ShoppingCart,
      sub: "All time",
    },
    {
      label: "Active files",
      value: contentCount.toString(),
      icon: FileText,
      sub: "Published",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, {session.user.name ?? session.user.email}
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, sub }) => (
          <Card key={label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {label}
              </CardTitle>
              <Icon className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{value}</div>
              <p className="text-xs text-muted-foreground mt-1">{sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
