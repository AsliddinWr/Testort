"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { signUp } from "@/lib/auth";

export default function RegisterPage() {
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const result = await signUp(String(form.get("email")), String(form.get("password")), String(form.get("fullName")));
    setMessage(result.message);
    setIsError(!result.ok);
    setLoading(false);
  }

  return (
    <main className="form-page">
      <section className="glass-card auth-card">
        <Link href="/" className="logo"><span className="logo-mark">T</span><span>Testora</span></Link>
        <h1>Ro'yxatdan o'tish</h1>
        <p>IELTS practice uchun shaxsiy dashboard yarating.</p>
        {message ? <div className={`notice ${isError ? "error" : "success"}`}>{message}</div> : null}
        <form className="form" onSubmit={onSubmit}>
          <div className="field"><label>Ism</label><input className="input" name="fullName" placeholder="Rustam Usmonov" required /></div>
          <div className="field"><label>Email</label><input className="input" type="email" name="email" placeholder="you@example.com" required /></div>
          <div className="field"><label>Parol</label><input className="input" type="password" name="password" minLength={6} placeholder="kamida 6 belgi" required /></div>
          <button className="btn btn-primary btn-full" disabled={loading}>{loading ? "Yaratilmoqda..." : "Register"}</button>
        </form>
        <p>Akkauntingiz bormi? <Link href="/login" className="gradient-text">Login</Link></p>
      </section>
    </main>
  );
}
