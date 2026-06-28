import { AppShell } from "@/components/AppShell";
import { ProtectedPage } from "@/components/ProtectedPage";

const rows = [
  { name: "Demo item 1", status: "active", value: "A" },
  { name: "Demo item 2", status: "pending", value: "B" },
  { name: "Demo item 3", status: "done", value: "C" }
];

export default function Page() {
  return (
    <ProtectedPage>
      <AppShell title="Admin Results" subtitle="O'quvchilar natijalarini ko'rish.">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Status</th><th>Value</th></tr></thead>
            <tbody>{rows.map((row) => <tr key={row.name}><td>{row.name}</td><td><span className="badge green">{row.status}</span></td><td>{row.value}</td></tr>)}</tbody>
          </table>
        </div>
      </AppShell>
    </ProtectedPage>
  );
}
