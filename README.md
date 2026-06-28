# Testora

Testora — IELTS va ingliz tili testlari uchun zamonaviy web platforma. Loyiha Next.js App Router, TypeScript va Supabase asosida Vercel deploy uchun tayyorlangan.

## Ishga tushirish

```bash
npm install
cp .env.example .env.local
npm run dev
```

Brauzerda oching:

```txt
http://localhost:3000
```

## Vercel deploy

Vercel dashboardda quyidagi environment variables qo'shiladi:

```txt
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
NEXT_PUBLIC_SITE_URL
```

Build sozlamalari:

```txt
Framework Preset: Next.js
Install Command: npm install
Build Command: npm run build
Output Directory: bo'sh qoldiriladi
```

## Struktura

```txt
src/app                 App Router sahifalari
src/components          Umumiy UI komponentlar
src/features/admin      Admin test builder modullari
src/lib                 Supabase va auth helperlar
public                  Rasmlar va iconlar
```
