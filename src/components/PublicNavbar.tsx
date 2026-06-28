import Link from "next/link";

export function PublicNavbar() {
  return (
    <header className="to-nav">
      <div className="to-nav-wrap">
        <Link href="/" className="to-logo" aria-label="TEST ORA home">
          <span className="to-logo-mark">T</span>
          <span className="to-logo-text">TEST<span>ORA</span></span>
        </Link>
        <nav className="to-links" aria-label="Main navigation">
          <Link className="to-link" href="/#skills">Exam section</Link>
          <Link className="to-link" href="/#experts">Experts</Link>
          <Link className="to-link" href="/#reviews">Reviews</Link>
          <Link className="to-link" href="/#faq">FAQ</Link>
          <Link className="to-link" href="/#contact">Contacts</Link>
        </nav>
        <div className="to-actions">
          <Link className="btn btn-ghost" href="/login">Sign in</Link>
          <Link className="btn btn-dark" href="/register">Sign up</Link>
        </div>
      </div>
    </header>
  );
}
