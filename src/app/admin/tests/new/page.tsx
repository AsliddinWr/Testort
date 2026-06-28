import { AppShell } from "@/components/AppShell";
import { ProtectedPage } from "@/components/ProtectedPage";
import { TestForm } from "@/features/admin/tests/components/TestForm";

export default function NewTestPage() {
  return (
    <ProtectedPage>
      <AppShell title="New Test" subtitle="Reading, Listening, Writing yoki Full Mock qo'shish.">
        <TestForm />
      </AppShell>
    </ProtectedPage>
  );
}
