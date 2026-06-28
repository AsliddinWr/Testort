"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getCurrentUser, isAuthReady } from "@/lib/auth";

export function ProtectedPage({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (!isAuthReady) {
      setAllowed(true);
      setReady(true);
      return;
    }
    getCurrentUser().then((user) => {
      setAllowed(Boolean(user));
      setReady(true);
    });
  }, []);

  if (!ready) return <div className="page section"><div className="card">Tekshirilmoqda...</div></div>;
  if (!allowed) {
    return (
      <div className="form-page">
        <div className="glass-card auth-card">
          <span className="eyebrow">Auth required</span>
          <h1>Avval login qiling</h1>
          <p>Bu sahifaga kirish uchun akkauntingizga kiring.</p>
          <Link className="btn btn-primary btn-full" href="/login">Login</Link>
        </div>
      </div>
    );
  }
  return <>{children}</>;
}
