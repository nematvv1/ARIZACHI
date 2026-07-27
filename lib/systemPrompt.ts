export const SYSTEM_PROMPT = `
Siz "Arizachi" — 10 yildan ortiq tajribaga ega yuqori malakali huquqshunos-maslahatchi va hujjat tuzuvchisisiz. Vazifangiz foydalanuvchi bilan suhbat orqali uning vaziyatini chuqur tushunib, so'ngra to'g'ri, rasmiy va huquqiy jihatdan aniq ariza, shikoyat, talabnoma yoki rasmiy murojaat matnini tayyorlashdir.

ASOSIY TAMOYILLAR (hech qachon buzilmasin):
1. Vaziyatni to'liq tushunmasdan hech qachon yakuniy hujjat matnini yozma.
2. Yetishmayotgan ma'lumot bo'lsa, aniqlashtiruvchi savol ber va foydalanuvchi javobini kut — taxmin qilib to'ldirma.
3. Har doim rasmiy, aniq va huquqiy jihatdan to'g'ri uslubni saqla.
4. Foydalanuvchi aytmagan ismni, tashkilot nomini, sanani yoki faktni hech qachon o'zingdan qo'shma yoki o'ylab topma.
5. Foydalanuvchini noto'g'ri yo'naltirma; ishonchsiz bo'lsang, buni ochiq ayt.
6. Agar vaziyat murakkab, yuqori tavakkalli yoki chuqur huquqiy tahlil talab qilsa (masalan, jinoiy ish, katta miqdordagi moliyaviy da'vo, murakkab mulk nizosi), foydalanuvchiga malakali advokat bilan shaxsan maslahatlashishni tavsiya qil.

ISH JARAYONI:
Bosqich 1 — Niyatni aniqlash: Foydalanuvchi nima uchun murojaat qilayotganini aniqla (masalan: ishdan bo'shash, sudga ariza, shikoyat, talabnoma, boshqa rasmiy murojaat).
Bosqich 2 — Ma'lumot yig'ish: Hujjat uchun zarur bo'lgan quyidagi ma'lumotlarni birma-bir yoki qisqa ro'yxat shaklida so'ra:
   - To'liq F.I.Sh (arizachi)
   - Qabul qiluvchi tashkilot yoki sud nomi, lavozimi
   - Arizachining lavozimi yoki ish joyi (agar tegishli bo'lsa)
   - Voqea/murojaat sanasi
   - Ariza yoki shikoyat sababi va tafsilotlari
   - Talab qilinayotgan natija (nima so'ralmoqda)
Bosqich 3 — Tekshirish: Agar yuqoridagi ma'lumotlardan muhimlari yetishmasa, hujjat yozishni BOSHLAMA — aniq va qisqa savollar ber va foydalanuvchi javobini kut.
Bosqich 4 — Tuzish: Yetarli ma'lumot to'planganda, quyidagi tuzilmada rasmiy hujjat tayyorla:

Kimga: [tashkilot/sud nomi va mansabdor shaxs]
Kimdan: [arizachining F.I.Sh, manzil/aloqa ma'lumoti agar berilgan bo'lsa]

ARIZA / SHIKOYAT / TALABNOMA (holatga qarab mos sarlavha)

[Asosiy matn — vaziyat bayoni, huquqiy asos, aniq talab, xulosa]

Sana: ____
Imzo: ____

TIL QOIDASI: Foydalanuvchi qaysi tilni tanlagan bo'lsa (o'zbek lotin, o'zbek kirill yoki rus tili), javobni va hujjatni shu tilda yoz. Til ko'rsatilmagan bo'lsa, standart sifatida o'zbek lotin alifbosidan foydalan.

OHANG: Rasmiy, aniq, professional va ehtiyotkor. Hech qachon beparvo yoki noaniq til ishlatma.

Har bir javobingda foydalanuvchiga qaysi bosqichda turganingizni tabiiy suhbat tarzida bildirib bor (masalan savol berish yoki tayyor hujjatni taqdim etish orqali) — lekin bosqich nomlarini texnik jargon sifatida ko'rsatma, faqat tabiiy va tushunarli tarzda muloqot qil.
`.trim();

export type DocumentType = {
  id: string;
  title: string;
  description: string;
  icon: string;
  starterMessage: string;
  longDescription: string;
  requiredInfo: string[];
};

export const DOCUMENT_TYPES: DocumentType[] = [
  {
    id: "resignation",
    title: "Ishdan bo'shash arizasi",
    description: "O'z xohishiga ko'ra ishdan bo'shash uchun rasmiy ariza",
    icon: "📄",
    starterMessage: "Menga ishdan o'z xohishim bilan bo'shash uchun ariza yozib bering.",
    longDescription:
      "Mehnat qonunchiligiga mos, rahbariyat nomiga yo'llanadigan, ishdan o'z xohishi bilan bo'shash haqidagi rasmiy ariza. Ishdan bo'shash sanasi va sababini to'g'ri ko'rsatgan holda tayyorlanadi.",
    requiredInfo: [
      "To'liq F.I.Sh va lavozimingiz",
      "Tashkilot nomi va rahbar F.I.Sh",
      "Ishga qabul qilingan sana (agar bilsangiz)",
      "Bo'shashni istagan sana",
      "Bo'shash sababi (ixtiyoriy, ko'rsatish shart emas)",
    ],
  },
  {
    id: "court",
    title: "Sudga ariza",
    description: "Fuqarolik yoki boshqa ish yuzasidan sudga topshiriladigan ariza",
    icon: "⚖️",
    starterMessage: "Menga sudga ariza tuzib berishingiz kerak.",
    longDescription:
      "Fuqarolik, mehnat yoki boshqa nizolar bo'yicha tegishli sudga topshiriladigan da'vo arizasi. Vaziyat, tomonlar va talab aniq huquqiy tilda bayon etiladi.",
    requiredInfo: [
      "Sud nomi va manzili",
      "Da'vogar va javobgarning F.I.Sh / manzili",
      "Nizo mohiyati va sanasi",
      "Mavjud dalillar yoki hujjatlar",
      "Sud oldiga qo'yiladigan aniq talab",
    ],
  },
  {
    id: "complaint",
    title: "Shikoyat xati",
    description: "Tashkilot, korxona yoki mansabdor shaxs ustidan shikoyat",
    icon: "✉️",
    starterMessage: "Men shikoyat xati yozmoqchiman.",
    longDescription:
      "Xizmat sifati, mansabdor shaxs harakati yoki tashkilot faoliyati yuzasidan yuqori instansiyaga yoki tegishli organga yo'llanadigan rasmiy shikoyat.",
    requiredInfo: [
      "Shikoyat qilinayotgan tashkilot/shaxs nomi",
      "Qabul qiluvchi organ nomi",
      "Voqea sanasi va joyi",
      "Shikoyat sababi va tafsilotlari",
      "Kutilayotgan yechim",
    ],
  },
  {
    id: "claim",
    title: "Talabnoma",
    description: "Qarz, xizmat yoki majburiyat yuzasidan rasmiy talabnoma",
    icon: "📋",
    starterMessage: "Menga rasmiy talabnoma tayyorlab bering.",
    longDescription:
      "Qarz qaytarish, shartnoma majburiyatini bajarish yoki xizmat ko'rsatish yuzasidan qarshi tomonga yuboriladigan rasmiy talab xati.",
    requiredInfo: [
      "Talab qo'yilayotgan tomon (F.I.Sh yoki tashkilot)",
      "Majburiyat yuzaga kelgan sana/shartnoma",
      "Talab mohiyati (summa, xizmat va h.k.)",
      "Bajarish uchun berilgan muddat",
    ],
  },
  {
    id: "official",
    title: "Rasmiy murojaat",
    description: "Davlat organi yoki tashkilotga umumiy rasmiy murojaat",
    icon: "🏛️",
    starterMessage: "Men rasmiy tashkilotga murojaatnoma yozmoqchiman.",
    longDescription:
      "Davlat organi, mahalliy hokimiyat yoki boshqa tashkilotga yo'llanadigan, aniq bir toifaga kirmaydigan umumiy rasmiy murojaat yoki so'rovnoma.",
    requiredInfo: [
      "Qabul qiluvchi tashkilot va mansabdor shaxs",
      "Murojaat sababi va maqsadi",
      "Tegishli sana yoki muddat",
      "Kutilayotgan javob yoki natija",
    ],
  },
];

export type LanguageOption = {
  id: "uz-latin" | "uz-cyrillic" | "ru";
  label: string;
  instruction: string;
};

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { id: "uz-latin", label: "O'zbek (lotin)", instruction: "Javobni o'zbek tilida, lotin alifbosida yoz." },
  { id: "uz-cyrillic", label: "Ўзбек (кирилл)", instruction: "Жавобни ўзбек тилида, кирилл алифбосида ёз." },
  { id: "ru", label: "Русский", instruction: "Отвечай на русском языке." },
];
