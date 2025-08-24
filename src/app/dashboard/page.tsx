import AppHeader from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function Dashboard() {
  const menuItems = [
    { href: "/truck/create", label: "Create Truck" },
    { href: "/truck/find", label: "Find Truck" },
    { href: "/receive?program=Target", label: "Receive Target" },
    { href: "/receive?program=Sam's", label: "Receive Sam's" },
    { href: "/receive?program=Amazon", label: "Receive Amazon" },
    { href: "/line-admin", label: "Device/Line Admin" },
    { href: "/reconciliation", label: "Reconciliation" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1">
        <div className="container py-8 mx-auto max-w-7xl">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Main Menu</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                {menuItems.map((item) => (
                  <Button key={item.href} asChild className="h-24 text-lg font-semibold">
                    <Link href={item.href}>{item.label}</Link>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
