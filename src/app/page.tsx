import Link from "next/link";
import Image from "next/image";

const skills = [
  {
    title: "Listening",
    badge: "Listening",
    image: "/pr-listening.png",
    text: "Exam recordings, all four parts and strict timing just like the real test.",
    reverse: false,
  },
  {
    title: "Reading",
    badge: "Reading",
    image: "/pr-reading.png",
    text: "Academic and exam-style passages with timed questions and detailed answer explanations.",
    reverse: true,
  },
  {
    title: "Writing",
    badge: "Writing",
    image: "/pr-writing.png",
    text: "Task-based writing assessed using real band descriptors and actionable improvement tips.",
    reverse: false,
  },
  {
    title: "Speaking",
    badge: "Speaking",
    image: "/pr-speaking.png",
    text: "Examiner-style questions with performance-based feedback to boost confidence.",
    reverse: true,
  },
];

const reviews = [
  "The interface feels clean and exam-like. It helped me practise without distractions.",
  "I like the skill cards and the dashboard. Everything is simple to understand.",
  "Reading and Listening sections are useful for daily preparation and timing practice.",
  "The platform is fast, responsive and easy for students to use on laptop or mobile.",
];

const faqs = [
  ["Is Testora for IELTS or CEFR?", "Testora is built for IELTS and CEFR-style practice, with Reading, Listening, Writing, Speaking and full mock sections."],
  ["Can I use it on Vercel?", "Yes. The project is configured for Vercel with Next.js build settings and environment variables for Supabase."],
  ["Does it support admin features?", "Yes. Admin routes for tests, students, payments, results and settings are included."],
  ["Is the public design changed?", "No. This version keeps the original TEST ORA purple and white landing style while removing heavy inline scripts."],
];

function MiniBars({ values }: { values: number[] }) {
  return (
    <div className="mock-bars" aria-hidden="true">
      {values.map((value, index) => (
        <span className="mb" key={index} style={{ height: `${value}px`, opacity: 0.55 + index * 0.07 }} />
      ))}
    </div>
  );
}

function DashboardMock({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "hero-mockup2" : "hero-mockup"}>
      <div className="mock-topbar">
        <div className="mock-logo">
          <div className="ml-mark">T</div>
          <span className="ml-name">TEST<span>ORA</span></span>
        </div>
        <div className="mock-nav">
          <div className="mn-item active">Dashboard</div>
          <div className="mn-item">Practice</div>
          <div className="mn-item">Billing</div>
          <div className="mn-item">Settings</div>
        </div>
        <div className="mock-user">
          <div className="mu-av">RU</div>
          <span className="mu-name">Rustam Usmonov</span>
        </div>
      </div>
      <div className="mock-body">
        <div className="mock-sb">
          <div className="msb-item active">Reading</div>
          <div className="msb-item">Listening</div>
          <div className="msb-item">Writing</div>
          <div className="msb-item">Speaking</div>
          <div className="msb-item">Full Mock</div>
        </div>
        <div className="mock-main">
          <div className="mock-stats">
            <div className="ms-card"><div className="ms-lbl">Total tests</div><div className="ms-val">200</div><div className="ms-sub">This month</div></div>
            <div className="ms-card"><div className="ms-lbl">Completed</div><div className="ms-val">100</div><div className="ms-sub">This month</div></div>
            <div className="ms-card"><div className="ms-lbl">Progress</div><div className="ms-val">50%</div><div className="ms-sub">This month</div></div>
            <div className="ms-card"><div className="ms-lbl">Skill score</div><div className="ms-val">6.5</div><div className="ms-sub">Band score</div></div>
          </div>
          <div className="mock-perf-title">Your skill performance</div>
          <div className="mock-perf-grid">
            <div className="mp-item"><div className="mp-head"><span>Reading</span><span className="mp-band">Band 6.5</span></div><MiniBars values={[8, 14, 11, 18, 16, 20]} /></div>
            <div className="mp-item"><div className="mp-head"><span>Listening</span><span className="mp-band">Band 6.5</span></div><MiniBars values={[7, 12, 15, 13, 19, 17]} /></div>
            <div className="mp-item"><div className="mp-head"><span>Speaking</span><span className="mp-band">Band 6.5</span></div><MiniBars values={[9, 11, 14, 18, 16, 20]} /></div>
            <div className="mp-item"><div className="mp-head"><span>Writing</span><span className="mp-band">Band 6.0</span></div><MiniBars values={[6, 10, 13, 12, 17, 15]} /></div>
          </div>
          <div className="mock-continue">
            <span className="mc-text">Continue last exam</span>
            <button className="mc-btn" type="button">Start new mock exam</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="to-nav">
        <div className="to-nav-wrap">
          <Link href="/" className="to-logo" aria-label="TEST ORA home">
            <span className="to-logo-mark">T</span>
            <span className="to-logo-text">TEST<span>ORA</span></span>
          </Link>
          <nav className="to-links" aria-label="Public navigation">
            <a className="to-link" href="#skills">Exam section</a>
            <a className="to-link" href="#experts">Experts</a>
            <a className="to-link" href="#reviews">Reviews</a>
            <a className="to-link" href="#faq">FAQ</a>
            <a className="to-link" href="#contact">Contacts</a>
          </nav>
          <div className="to-actions">
            <Link className="btn btn-ghost" href="/login">Sign in</Link>
            <Link className="btn btn-dark" href="/register">Sign up</Link>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-left">
              <h1>Experience the real<br /><span className="purple">IELTS &amp; CEFR</span><br />exam atmosphere<br />with us!</h1>
              <p>Train with authentic IELTS &amp; CEFR tests and achieve your target score with confidence.</p>
              <div className="hero-chips">
                <span>Fast</span><div className="hero-chip-dot" /><span>Accurate</span><div className="hero-chip-dot" /><span>Exam-style</span>
              </div>
              <Link className="btn btn-hero" href="/practice">Start mock test <span className="btn-hero-arrow">→</span></Link>
            </div>
            <div className="hero-right">
              <div className="mockups-wrap">
                <DashboardMock />
                <DashboardMock compact />
              </div>
            </div>
          </div>
        </section>

        <section className="stats-bar" aria-label="Platform stats">
          <div className="sb-item"><div className="sb-icon">120+</div><div className="sb-num">120+</div><div className="sb-lbl">Upcoming exam materials</div></div>
          <div className="sb-item"><div className="sb-icon">24/7</div><div className="sb-num">24/7</div><div className="sb-lbl">Access Anywhere</div></div>
          <div className="sb-item"><div className="sb-icon">IELTS</div><div className="sb-num">IELTS &amp; CEFR</div><div className="sb-lbl">The choice is yours!</div></div>
        </section>

        <section className="sec sec-center">
          <span className="sec-tag">Why Choose Us?</span>
          <h2 className="sec-title">Why Choose Our Platform?</h2>
          <p className="sec-desc">Get the authentic computer-based IELTS &amp; CEFR experience with advanced features built to help you succeed.</p>
          <div className="why-grid">
            <article className="why-card"><div className="why-icon">01</div><h3>Authentic Interface</h3><p>Practice on a clean interface inspired by real computer-delivered exams.</p></article>
            <article className="why-card"><div className="why-icon">02</div><h3>Real Exam Timing</h3><p>Accurate test timing with countdowns and smooth section changes.</p></article>
            <article className="why-card"><div className="why-icon">03</div><h3>Skill-based lessons</h3><p>Access targeted lessons to improve Reading, Listening, Writing and Speaking.</p></article>
          </div>
        </section>

        <section id="skills" className="sec skills-bg">
          <div className="sec-center">
            <span className="sec-tag">Exam section</span>
            <h2 className="sec-title">Practise and Improve All Four Core English Skills</h2>
            <p className="sec-desc">Practise Listening, Reading, Speaking, and Writing in a real exam-style environment with accurate scoring and clear feedback.</p>
          </div>
          {skills.map((skill) => {
            const image = <div className="skill-img"><Image src={skill.image} alt={`${skill.title} practice`} width={280} height={210} priority={skill.title === "Listening"} /></div>;
            const card = (
              <div className="skill-card">
                <div className="skill-badge"><span>{skill.badge}</span></div>
                <h3>{skill.title}</h3>
                <p>{skill.text}</p>
                <Link className="btn btn-primary btn-journey" href="/practice">Start Journey</Link>
              </div>
            );
            return <div className={skill.reverse ? "skill-row reverse" : "skill-row"} key={skill.title}>{skill.reverse ? <>{card}{image}</> : <>{image}{card}</>}</div>;
          })}
        </section>

        <section className="sec sec-center">
          <span className="sec-tag">How it works</span>
          <h2 className="sec-title">Start practising in four steps</h2>
          <div className="steps-grid">
            <article className="step-card"><div className="step-num">1</div><h3>Create account</h3><p>Register and open your student dashboard.</p></article>
            <article className="step-card"><div className="step-num">2</div><h3>Choose skill</h3><p>Select Reading, Listening, Writing, Speaking or Full Mock.</p></article>
            <article className="step-card"><div className="step-num">3</div><h3>Take test</h3><p>Practise with exam-style timer and stable layout.</p></article>
            <article className="step-card"><div className="step-num">4</div><h3>Review result</h3><p>Track accuracy, score and weak points.</p></article>
          </div>
        </section>

        <section className="mob-sec">
          <div className="mob-inner">
            <div className="mob-left">
              <h2 className="mob-title">Practise anywhere with a responsive dashboard</h2>
              <p className="mob-desc">The same purple TEST ORA style works on desktop and mobile without heavy animations or layout jumps.</p>
              <div className="hero-chips"><span>Fast loading</span><div className="hero-chip-dot" /><span>No flicker</span><div className="hero-chip-dot" /><span>Vercel ready</span></div>
            </div>
            <div className="mob-right">
              <div className="phone-mock">
                <div className="pm-target"><div className="pm-t-lbl">Target band</div><div className="pm-t-val">7.5</div><div className="pm-t-bar"><div className="pm-t-fill" /></div><div className="pm-t-sub">75% completed</div></div>
                <div className="pm-skills-grid">
                  <div className="pm-skill"><div className="pm-sk-lbl">Reading</div><div className="pm-sk-val">6.5</div></div>
                  <div className="pm-skill"><div className="pm-sk-lbl">Listening</div><div className="pm-sk-val">7.0</div></div>
                  <div className="pm-skill"><div className="pm-sk-lbl">Writing</div><div className="pm-sk-val">6.0</div></div>
                  <div className="pm-skill"><div className="pm-sk-lbl">Speaking</div><div className="pm-sk-val">6.5</div></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="experts" className="sec experts-sec">
          <div className="expert-layout">
            <div className="expert-img">
              <div>
                <div className="expert-name">Rustam Usmonov</div>
                <div className="expert-role">IELTS content creator</div>
                <p className="sec-desc" style={{ margin: 0, textAlign: "left" }}>Structured practice, clean tests and student-friendly explanations.</p>
              </div>
            </div>
            <div>
              <span className="sec-tag">Experts</span>
              <h2 className="sec-title">Prepared for real student practice</h2>
              <p className="sec-desc" style={{ margin: "0 0 20px", textAlign: "left" }}>The platform keeps the original design but now uses lighter pages and cleaner logic for smoother navigation.</p>
              <div className="expert-mini"><div className="em-av">RU</div><div><div className="expert-name" style={{ fontSize: 14 }}>Rustam Usmonov</div><div className="expert-role" style={{ fontSize: 12 }}>@rustam_usmon0v</div></div></div>
            </div>
          </div>
        </section>

        <section className="partners-sec">
          <div className="partners-label">TRUSTED PRACTICE SECTIONS</div>
          <div className="partners-row">
            {['Reading', 'Listening', 'Writing', 'Speaking', 'Full Mock'].map((item) => <div className="partner-item" key={item}><span className="partner-logo">T</span>{item}</div>)}
          </div>
          <div className="partner-box why-card">
            <h2 className="sec-title">Ready to build your IELTS test platform?</h2>
            <p className="sec-desc">Use the admin panel to manage tests, students, results and payments.</p>
            <Link className="btn btn-primary" href="/admin">Open admin panel</Link>
          </div>
        </section>

        <section id="reviews" className="sec reviews-sec">
          <div className="sec-center">
            <span className="sec-tag">Reviews</span>
            <h2 className="sec-title">What students say</h2>
          </div>
          <div className="reviews-grid">
            {reviews.map((review, index) => <article className="rv-card" key={review}><p className="rv-text">“{review}”</p><div className="rv-user"><div className="rv-av">{index + 1}</div><div className="rv-name">Testora student</div></div></article>)}
          </div>
        </section>

        <section id="faq" className="sec faq-sec">
          <div className="sec-center"><span className="sec-tag">FAQ</span><h2 className="sec-title">Frequently asked questions</h2></div>
          <div className="faq-list">
            {faqs.map(([q, a]) => <article className="faq-item" key={q}><div className="faq-q"><span>{q}</span><span>+</span></div><div className="faq-a">{a}</div></article>)}
          </div>
        </section>

        <section className="cta-sec sec">
          <div className="cta-content"><h2 className="sec-title">Start your IELTS journey with Testora</h2><p className="sec-desc">Original design, smoother logic and Vercel-ready structure.</p><Link className="btn btn-primary" href="/register">Create account</Link></div>
        </section>

        <section id="contact" className="sec contact-sec">
          <div className="sec-center"><span className="sec-tag">Contacts</span><h2 className="sec-title">Contact us</h2></div>
          <div className="contact-grid">
            <div>
              <div className="c-item"><div className="c-icon">@</div><div><div className="c-label">Telegram</div><div className="c-val">@rustam_usmon0v</div></div></div>
              <div className="c-item"><div className="c-icon">T</div><div><div className="c-label">Platform</div><div className="c-val">TEST ORA</div></div></div>
            </div>
            <form className="form">
              <input className="cf-input" placeholder="Your name" />
              <input className="cf-input" placeholder="Your email" />
              <textarea className="cf-input cf-ta" placeholder="Message" />
              <button className="btn btn-primary btn-full" type="button">Send message</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="page">
          <div className="footer-top">
            <div><Link href="/" className="to-logo"><span className="to-logo-mark">T</span><span className="to-logo-text">TEST<span>ORA</span></span></Link><p className="footer-desc">IELTS &amp; CEFR practice platform with original Testora style.</p></div>
            <div className="footer-links"><h4>Pages</h4><Link href="/practice">Practice</Link><Link href="/dashboard">Dashboard</Link><Link href="/admin">Admin</Link></div>
            <div className="footer-links"><h4>Skills</h4><a href="#skills">Reading</a><a href="#skills">Listening</a><a href="#skills">Writing</a><a href="#skills">Speaking</a></div>
          </div>
          <div className="footer-bottom"><p>© 2026 TEST ORA. All rights reserved.</p><p>Optimized for Vercel.</p></div>
        </div>
      </footer>
    </>
  );
}
