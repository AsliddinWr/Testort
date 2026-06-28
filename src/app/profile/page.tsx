import { AppShell } from "@/components/AppShell";
import { ProtectedPage } from "@/components/ProtectedPage";

export default function ProfilePage() {
  return (
    <ProtectedPage>
      <AppShell title="Profile" subtitle="Akkaunt va learning goal sozlamalari.">
        <div className="grid grid-3">
          <section className="card" style={{ gridColumn: "span 2" }}>
            <h3>Profile information</h3>
            <form className="form">
              <div className="field"><label>Full name</label><input className="input" defaultValue="Rustam Usmonov" /></div>
              <div className="field"><label>Target band</label><select className="select" defaultValue="8.5"><option>7.0</option><option>7.5</option><option>8.0</option><option>8.5</option><option>9.0</option></select></div>
              <button className="btn btn-primary" type="button">Save changes</button>
            </form>
          </section>
          <aside className="card"><span className="eyebrow">Goal</span><h3>Band 8.5</h3><p>Daily Reading, Listening analysis va Writing feedback.</p></aside>
        </div>
      </AppShell>
    </ProtectedPage>
  );
}
