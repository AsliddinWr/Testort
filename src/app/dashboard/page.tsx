import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { ProtectedPage } from "@/components/ProtectedPage";

const tasks = [
  { title: "Reading Passage 1", skill: "Reading", status: "Today" },
  { title: "Listening Section 3", skill: "Listening", status: "Trap focus" },
  { title: "Writing Task 1", skill: "Writing", status: "Band 8+" }
];

export default function DashboardPage() {
  return (
    <ProtectedPage>
      <AppShell title="Dashboard" subtitle="Bugungi practice va progress ko'rsatkichlari.">
        <div className="grid grid-4">
          <div className="stat"><strong>7.5</strong><span>Current band</span></div>
          <div className="stat"><strong>84%</strong><span>Accuracy</span></div>
          <div className="stat"><strong>21</strong><span>Completed tests</span></div>
          <div className="stat"><strong>9</strong><span>Day streak</span></div>
        </div>
        <section className="section">
          <div className="section-head">
            <div><span className="eyebrow">Daily plan</span><h2>Bugungi vazifalar</h2></div>
            <Link className="btn btn-primary" href="/practice">Practice boshlash</Link>
          </div>
          <div className="grid grid-3">
            {tasks.map((task) => (
              <article className="card" key={task.title}>
                <span className="badge">{task.skill}</span>
                <h3>{task.title}</h3>
                <p>{task.status}</p>
                <div className="progress"><span style={{ width: task.skill === "Reading" ? "72%" : task.skill === "Listening" ? "55%" : "35%" }} /></div>
              </article>
            ))}
          </div>
        </section>
      </AppShell>
    </ProtectedPage>
  );
}
