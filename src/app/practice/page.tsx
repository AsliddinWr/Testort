import { AppShell } from "@/components/AppShell";
import { ProtectedPage } from "@/components/ProtectedPage";

const tests = [
  { title: "IELTS Reading — Symbols", skill: "Reading", level: "B2-C1", time: "60 min", status: "published" },
  { title: "Listening Full Test V9T1", skill: "Listening", level: "B2", time: "35 min", status: "published" },
  { title: "Writing Task 1 — Charts", skill: "Writing", level: "C1", time: "20 min", status: "draft" },
  { title: "Speaking Part 1 — Daily Routine", skill: "Speaking", level: "B2+", time: "15 min", status: "published" },
  { title: "Full Mock — Academic", skill: "Full Mock", level: "C1", time: "180 min", status: "published" }
];

export default function PracticePage() {
  return (
    <ProtectedPage>
      <AppShell title="Practice" subtitle="Skill bo'yicha testlarni tanlang.">
        <div className="grid grid-3">
          {tests.map((test) => (
            <article className="card" key={test.title}>
              <span className={`badge ${test.status === "published" ? "green" : "orange"}`}>{test.status}</span>
              <h3>{test.title}</h3>
              <p>{test.skill} · {test.level} · {test.time}</p>
              <button className="btn btn-primary">Start test</button>
            </article>
          ))}
        </div>
      </AppShell>
    </ProtectedPage>
  );
}
