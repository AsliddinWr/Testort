"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { signIn } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const result = await signIn(String(form.get("email")), String(form.get("password")));
    setMessage(result.message);
    setIsError(!result.ok);
    setLoading(false);
    if (result.ok) router.push("/dashboard");
  }

  return (
    <main className="form-page">
      <section className="glass-card auth-card">
        <Link href="/" className="logo"><span className="logo-mark">T</span><span>Testora</span></Link>
        <h1>Akkauntga kirish</h1>
        <p>Practice dashboard va admin panelga kirish uchun login qiling.</p>
        {message ? <div className={`notice ${isError ? "error" : "success"}`}>{message}</div> : null}
        <form className="form" onSubmit={onSubmit}>
          <div className="field"><label>Email</label><input className="input" type="email" name="email" placeholder="you@example.com" required /></div>
          <div className="field"><label>Parol</label><input className="input" type="password" name="password" placeholder="••••••••" required /></div>
          <button className="btn btn-primary btn-full" disabled={loading}>{loading ? "Kirilmoqda..." : "Login"}</button>
        </form>
        <p>Akkaunt yo'qmi? <Link href="/register" className="gradient-text">Ro'yxatdan o'ting</Link></p>
      </section>
    </main>
  );
}
