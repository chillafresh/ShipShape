import Link from "next/link";
import AppLogo from "./app-logo";

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card">
      <div className="container flex items-center h-16 max-w-7xl">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="size-10">
            <AppLogo />
          </div>
          <h1 className="text-2xl font-bold text-foreground font-headline">ShipShape</h1>
        </Link>
      </div>
    </header>
  );
}
