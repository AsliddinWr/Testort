# Testora — no-design-change Vercel fix

Bu zipda maqsad: dizaynni o'zgartirmasdan Vercel/build va env bilan bog'liq xatolarni tuzatish.

Tegilgan asosiy texnik joylar:

- `neext-env.d.ts` typo `next-env.d.ts`ga to'g'rilandi.
- `tsconfig.json` include shu nomga moslandi.
- `src/lib/supabase.ts` env yo'q paytda import vaqtida saytni yiqitmaydigan qilindi.
- `vercel.json` va `.env.example` qo'shildi.

Dizayn, ranglar, public landing page ko'rinishi, layout classlari va matnlar maqsadli ravishda qayta dizayn qilinmadi.

## Codespacesda ishlatish

```bash
npm install
npm run build
```

Build o'tsa:

```bash
git add -A
git commit -m "Fix Vercel build without changing design"
git push
```

## Agar hozirgi GitHub repo ustida faqat fix qilishni xohlasangiz

Repo rootida:

```bash
python3 APPLY_MINIMAL_FIXES_TO_CURRENT_REPO.py
npm install
npm run build
```
