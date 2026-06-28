import { supabase, isSupabaseConfigured } from "@/lib/supabase";

export const isAuthReady = isSupabaseConfigured;

export async function signIn(email: string, password: string) {
  if (!supabase) return { ok: false, message: "Supabase env variables hali qo'yilmagan. Demo mode ishlayapti." };
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { ok: false, message: error.message };
  return { ok: true, message: "Login muvaffaqiyatli." };
}

export async function signUp(email: string, password: string, fullName: string) {
  if (!supabase) return { ok: false, message: "Supabase env variables hali qo'yilmagan. Demo mode ishlayapti." };
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } }
  });
  if (error) return { ok: false, message: error.message };
  return { ok: true, message: "Ro'yxatdan o'tdingiz. Email confirmation talab qilinishi mumkin." };
}

export async function signOut() {
  if (!supabase) return;
  await supabase.auth.signOut();
}

export async function getCurrentUser() {
  if (!supabase) return null;
  const { data } = await supabase.auth.getUser();
  return data.user;
}
