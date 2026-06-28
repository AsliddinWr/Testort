import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { ProtectedPage } from "@/components/ProtectedPage";

const cards = [
  { title: "Tests", href: "/admin/tests", value: "18", text: "Test yaratish va publish qilish." },
  { title: "Questions", href: "/admin/questions", value: "642", text: "Savollar banki." },
  { title: "Students", href: "/admin/students", value: "214", text: "O'quvchilar ro'yxati." },
  { title: "Payments", href: "/admin/payments", value: "32", text: "To'lovlar nazorati." },
  { title: "Results", href: "/admin/results", value: "1.2k", text: "Natijalar analytics." },
  { title: "Settings", href: "/admin/settings", value: "⚙️", text: "Platform sozlamalari." }
];

export default function AdminPage() {
  return (
    <ProtectedPage>
      <AppShell title="Admin Panel" subtitle="Testora boshqaruv markazi.">
        <div className="grid grid-3">
          {cards.map((card) => (
            <Link className="card" href={card.href} key={card.title}>
              <span className="eyebrow">{card.title}</span>
              <h3 style={{ fontSize: 38, margin: "12px 0" }}>{card.value}</h3>
              <p>{card.text}</p>
            </Link>
          ))}
        </div>
      </AppShell>
    </ProtectedPage>
  );
}
