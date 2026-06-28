import Link from "next/link";
import { PublicNavbar } from "@/components/PublicNavbar";

const tools = [
  { title: "Vocabulary Bank", text: "B2/C1/C2 words, collocations va Uzbek translation." },
  { title: "Writing Planner", text: "Task 1/2 structure, intro, overview va high-level phrases." },
  { title: "Speaking Builder", text: "Direct answer → reason → extra detail formatida javob tayyorlash." },
  { title: "Listening Trap List", text: "Distractors, paraphrase va section-by-section analysis." }
];

export default function StudyToolsPage() {
  return (
    <>
      <PublicNavbar />
      <main className="page section">
        <span className="eyebrow">Study tools</span>
        <h1 style={{ fontSize: 54, letterSpacing: "-.06em", marginBottom: 10 }}>IELTS tayyorgarlik uchun yordamchi bo'limlar.</h1>
        <p className="lead">O'qituvchi va o'quvchilar uchun tez ishlaydigan reusable tools.</p>
        <div className="grid grid-4" style={{ marginTop: 24 }}>
          {tools.map((tool) => <article className="card" key={tool.title}><div className="icon-circle">✨</div><h3>{tool.title}</h3><p>{tool.text}</p></article>)}
        </div>
        <div className="hero-actions"><Link className="btn btn-primary" href="/dashboard">Dashboardga o'tish</Link></div>
      </main>
    </>
  );
}
