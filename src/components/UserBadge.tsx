"use client";

import { useEffect, useState } from "react";
import { getCurrentUser } from "@/lib/auth";

export function UserBadge() {
  const [email, setEmail] = useState("demo@testora.uz");

  useEffect(() => {
    getCurrentUser().then((user) => {
      if (user?.email) setEmail(user.email);
    });
  }, []);

  return <span className="badge">{email}</span>;
}
