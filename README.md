# Arizachi

Ariza, shikoyat, talabnoma va rasmiy murojaatlarni sun'iy intellekt yordamida tayyorlovchi veb-sayt. Next.js (App Router) + Tailwind CSS + Framer Motion + OpenAI API + Auth.js (Google Sign-In) asosida qurilgan.

## Sozlash

1. Paketlarni o'rnating (agar hali o'rnatilmagan bo'lsa):

   ```bash
   npm install
   ```

2. `.env.local.example` faylidan nusxa olib `.env.local` yarating:

   ```bash
   cp .env.local.example .env.local
   ```

   ### OpenAI (chat uchun)

   ```env
   OPENAI_API_KEY=sk-...sizning-kalitingiz...
   OPENAI_MODEL=gpt-5.5
   ```

   - API kalitni https://platform.openai.com/api-keys sahifasidan olasiz.
   - `OPENAI_MODEL` standart qiymati `gpt-5.5`. Hisobingizda yanada yangi model mavjud bo'lsa (masalan `gpt-5.6`), shu yerga yozib almashtirishingiz mumkin.

   ### Google Sign-In (Auth.js orqali)

   ```env
   AUTH_GOOGLE_ID=...apps.googleusercontent.com
   AUTH_GOOGLE_SECRET=...
   AUTH_SECRET=...
   ```

   Google hisob ma'lumotlarini olish uchun:
   1. https://console.cloud.google.com/apis/credentials sahifasiga kiring (kerak bo'lsa yangi loyiha yarating).
   2. **OAuth consent screen** ni sozlang (External, ilova nomi: Arizachi).
   3. **Create Credentials → OAuth client ID → Web application** ni tanlang.
   4. **Authorized redirect URIs** ga quyidagini qo'shing:
      - Lokal ishlash uchun: `http://localhost:3000/api/auth/callback/google`
      - Production uchun: `https://sizning-domeningiz.com/api/auth/callback/google`
   5. Yaratilgan **Client ID** va **Client secret** ni `.env.local` dagi `AUTH_GOOGLE_ID` va `AUTH_GOOGLE_SECRET` ga qo'ying.
   6. `AUTH_SECRET` — sessiyani shifrlash uchun tasodifiy kalit. Terminalda generatsiya qiling:
      ```bash
      npx auth secret
      # yoki
      openssl rand -base64 32
      ```

   `.env.local` fayli `.gitignore` orqali repozitoriyga tushmaydi — kalitlarni hech qachon kodga yozib qo'ymang yoki commit qilmang.

3. Dasturni ishga tushiring:

   ```bash
   npm run dev
   ```

   [http://localhost:3000](http://localhost:3000) manzilida ochiladi.

## Sahifalar tuzilishi

- `/` — splash (kirish) sahifasi: brending va Google orqali kirish/ro'yxatdan o'tish.
- `/home` — asosiy sahifa: hero, xususiyatlar, "qanday ishlaydi", hujjat turlari preview.
- `/documents` — barcha hujjat turlari ro'yxati.
- `/documents/[id]` — har bir hujjat turi uchun batafsil sahifa.
- `/chat` — AI bilan suhbat sahifasi (`?type=` query param orqali hujjat turi bilan boshlanishi mumkin).

## Loyiha tuzilishi

- `lib/systemPrompt.ts` — AI yordamchining tizim prompti, hujjat turlari va til sozlamalari.
- `app/api/chat/route.ts` — OpenAI Chat Completions API'ga oqim (streaming) so'rovini yuboruvchi backend endpoint.
- `auth.ts`, `app/api/auth/[...nextauth]/route.ts` — Auth.js (Google Sign-In) sozlamalari.
- `components/ChatPanel.tsx` — chat interfeysi (til tanlash, xabar tarixi, nusxalash).
- `components/TiltCard.tsx`, `components/DocTypeCard.tsx` — sichqoncha harakatiga qarab egiluvchi 3D karta effekti.
- `components/illustrations/` — huquqiy mavzudagi SVG illyustratsiyalar.
- `app/(site)/` — Navbar va Footer bilan o'ralgan asosiy sahifalar guruhi.

## Eslatma

Ushbu yordamchi umumiy hujjat loyihasini tayyorlashda ko'maklashadi va professional yuridik maslahat o'rnini bosmaydi. Murakkab yoki yuqori tavakkalli vaziyatlarda malakali advokat bilan shaxsan maslahatlashish tavsiya etiladi.
