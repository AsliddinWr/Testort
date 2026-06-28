import Link from "next/link";
import { LogoutButton } from "@/components/LogoutButton";
import { UserBadge } from "@/components/UserBadge";

const nav = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/practice", label: "Practice" },
  { href: "/results", label: "Results" },
  { href: "/studytools", label: "Study Tools" },
  { href: "/profile", label: "Profile" },
  { href: "/admin", label: "Admin" }
];

export function AppShell({ children, title, subtitle }: { children: React.ReactNode; title: string; subtitle?: string }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link href="/" className="logo"><span className="logo-mark">T</span><span>Testora</span></Link>
        <nav className="sidebar-nav">
          {nav.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
      </aside>
      <main className="main">
        <div className="topbar">
          <div>
            <h1>{title}</h1>
            {subtitle ? <p>{subtitle}</p> : null}
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            <UserBadge />
            <LogoutButton />
          </div>
        </div>
        {children}
      </main>
    </div>
  );
}
