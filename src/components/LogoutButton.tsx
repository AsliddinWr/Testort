"use client";

import { useRouter } from "next/navigation";
import { signOut } from "@/lib/auth";

export function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await signOut();
    router.push("/login");
  }

  return <button className="btn btn-soft" onClick={handleLogout}>Chiqish</button>;
}
