import { supabase } from "@/lib/supabase";
import type { AdminTest } from "@/features/admin/tests/types/test";

export const demoTests: AdminTest[] = [
  { id: "rd-001", title: "IELTS Reading — Symbols", skill: "reading", level: "B2-C1", durationMinutes: 60, status: "published", questions: [] },
  { id: "ls-001", title: "Listening Full Test V9T1", skill: "listening", level: "B2", durationMinutes: 35, status: "published", questions: [] },
  { id: "wm-001", title: "Writing Task 1 — Maps", skill: "writing", level: "C1", durationMinutes: 20, status: "draft", questions: [] }
];

export async function listTests(): Promise<AdminTest[]> {
  if (!supabase) return demoTests;
  const { data, error } = await supabase.from("tests").select("*").order("created_at", { ascending: false });
  if (error || !data) return demoTests;
  return data.map((row) => ({
    id: row.id,
    title: row.title,
    skill: row.skill,
    level: row.level,
    durationMinutes: row.duration_minutes,
    status: row.status,
    questions: []
  })) as AdminTest[];
}

export async function saveTest(test: AdminTest) {
  if (!supabase) return { ok: true, message: "Demo mode: test local ko'rinishda saqlandi." };
  const { error } = await supabase.from("tests").upsert({
    id: test.id,
    title: test.title,
    skill: test.skill,
    level: test.level,
    duration_minutes: test.durationMinutes,
    status: test.status
  });
  if (error) return { ok: false, message: error.message };
  return { ok: true, message: "Test saqlandi." };
}
