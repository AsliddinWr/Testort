from pathlib import Path
import json

root = Path.cwd()

# 1) next-env typo fix
wrong = root / "neext-env.d.ts"
right = root / "next-env.d.ts"
if wrong.exists() and not right.exists():
    wrong.rename(right)
if not right.exists():
    right.write_text('/// <reference types="next" />\n/// <reference types="next/image-types/global" />\n\n// NOTE: This file should not be edited\n// see https://nextjs.org/docs/app/api-reference/config/typescript for more information.\n', encoding="utf-8")

# 2) tsconfig include fix
p = root / "tsconfig.json"
if p.exists():
    data = json.loads(p.read_text(encoding="utf-8"))
    inc = data.get("include", [])
    inc = [x for x in inc if x != "neext-env.d.ts"]
    if "next-env.d.ts" not in inc:
        inc.insert(0, "next-env.d.ts")
    data["include"] = inc
    p.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

# 3) Supabase import-time crash fix, design untouched
supabase_file = root / "src" / "lib" / "supabase.ts"
if supabase_file.exists():
    supabase_file.write_text('''import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl as string, supabaseAnonKey as string, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export function requireSupabase() {
  if (!supabase) {
    throw new Error(
      "Supabase environment variables are missing. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
    );
  }

  return supabase;
}
''', encoding="utf-8")

# 4) Vercel + env sample
(root / "vercel.json").write_text('''{
  "framework": "nextjs",
  "installCommand": "npm ci",
  "buildCommand": "npm run build"
}
''', encoding="utf-8")

example = root / ".env.example"
if not example.exists():
    example.write_text('''NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
''', encoding="utf-8")

print("OK: Minimal Vercel fixes applied. Design files were not touched.")
