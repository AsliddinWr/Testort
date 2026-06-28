# Testora — original design fixed version

Bu versiyada public landing sahifa TEST ORA original purple/white dizayniga qaytarildi.
Redesign qilinmagan: hero, dashboard mockup, exam sections, experts, reviews, FAQ, contact va footer original uslubga yaqin saqlandi.

## Tuzatilgan narsalar

- `neext-env.d.ts` typodan `next-env.d.ts`ga tuzatildi.
- `tsconfig.json` include qismi `next-env.d.ts` bilan moslandi.
- `package.json` build script Vercelga mos: `next build`.
- Homepage ichidagi og'ir inline HTML/script yondashuvi olib tashlanib, static React + CSS qilindi.
- Auth/Supabase env yo'q bo'lsa sayt import paytida yiqilib ketmaydi.
- Flicker kamayishi uchun public sahifada client-side auth inject ishlatilmaydi.
- Navbar, hero, dashboard mockup va sectionlar SSR orqali darrov chiqadi.

## Ishga tushirish

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Vercel env

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

## Deploy

```bash
npm run build
git add -A
git commit -m "Restore original Testora design and fix Vercel issues"
git push
```
