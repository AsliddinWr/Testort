import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { ProtectedPage } from "@/components/ProtectedPage";
import { TestList } from "@/features/admin/tests/components/TestList";

export default function AdminTestsPage() {
  return (
    <ProtectedPage>
      <AppShell title="Tests" subtitle="Test yaratish, tahrirlash va publish qilish.">
        <div className="section-head"><span className="eyebrow">Admin tests</span><Link className="btn btn-primary" href="/admin/tests/new">+ New test</Link></div>
        <TestList />
      </AppShell>
    </ProtectedPage>
  );
}
