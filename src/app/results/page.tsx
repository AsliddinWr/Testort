import { AppShell } from "@/components/AppShell";
import { ProtectedPage } from "@/components/ProtectedPage";

const results = [
  { test: "Reading Passage 1", score: "34/40", band: "7.5", date: "Today" },
  { test: "Listening Section 3", score: "27/40", band: "6.5", date: "Yesterday" },
  { test: "Full Mock Academic", score: "122/160", band: "7.0", date: "2 days ago" }
];

export default function ResultsPage() {
  return (
    <ProtectedPage>
      <AppShell title="Results" subtitle="Natijalar va band tracking.">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Test</th><th>Score</th><th>Band</th><th>Date</th></tr></thead>
            <tbody>{results.map((item) => <tr key={item.test}><td>{item.test}</td><td>{item.score}</td><td><span className="badge green">{item.band}</span></td><td>{item.date}</td></tr>)}</tbody>
          </table>
        </div>
      </AppShell>
    </ProtectedPage>
  );
}
