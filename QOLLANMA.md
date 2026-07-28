# O'yin Portal — Sozlash Qo'llanmasi

## Fayllar tuzilishi
- `index.html` — kirish / ro'yxatdan o'tish
- `dashboard.html` — bosh sahifa (o'yinlar, a'zolar ro'yxati)
- `game-yulduz.html` — Yulduz terish (arcade)
- `game-tez.html` — Tezkor bosish (reaksiya)
- `game-xotira.html` — Xotira o'yini (juftlik topish)
- `admin.html` — admin panel (statistika, foydalanuvchilar, reytinglar)
- `firebase-init.js` — barcha sahifalar ishlatadigan umumiy Firebase kodi
- `shared.css` — umumiy dizayn
- `firebase-rules.json` — Realtime Database xavfsizlik qoidalari

## 1. Firebase loyihasini yaratish
1. https://console.firebase.google.com → **Add project**
2. **Build → Authentication → Get started → Email/Password** ni yoqing
3. **Build → Realtime Database → Create Database** → "Start in test mode"
4. **⚙️ Project settings → General → Your apps → Web (`</>`)** orqali yangi web-app qo'shing
5. Sizga beriladigan `firebaseConfig` obyektini **`firebase-init.js`** faylining eng
   yuqorisiga, `YOUR_API_KEY` va boshqa `YOUR_...` qiymatlar o'rniga qo'ying.
   (Bu bitta joyda o'zgartirilsa, barcha sahifalarga ta'sir qiladi.)

## 2. Xavfsizlik qoidalarini joylash
Firebase Console → Realtime Database → **Rules** bo'limiga o'ting va
`firebase-rules.json` faylining ichidagi matnni to'liq nusxalab joylashtiring,
so'ng **Publish** tugmasini bosing.

Bu qoidalar:
- Faqat ro'yxatdan o'tgan (login qilgan) foydalanuvchilarga o'qish/yozish huquqi beradi
- Har bir foydalanuvchi faqat **o'z** profilini o'zgartira oladi
- Ochkolar mantiqan mumkin bo'lgan chegaradan oshmasligini tekshiradi (soxta natijalarning oldini olish)

## 3. Admin huquqini berish
`admin.html` faylini oching, quyidagi qatorni toping:
```js
const ADMIN_EMAILS = ['admin@example.com'];
```
O'zingizning (yoki boshqa xodimlaringizning) ro'yxatdan o'tgan email manzilini
shu ro'yxatga qo'shing. Masalan:
```js
const ADMIN_EMAILS = ['siz@gmail.com', 'hamkasb@gmail.com'];
```

**Diqqat:** bu faqat interfeysni yashiradi/ko'rsatadi. Chinakam xavfsizlik uchun
kelajakda `firebase-rules.json` ichida ham `/admins/{uid}` degan alohida tugun
yaratib, faqat o'sha UID'larga maxsus yozish huquqi berish tavsiya etiladi.

## 4. Joylashtirish (hosting)
Ikkala variant ham bepul:
- **GitHub Pages**: barcha fayllarni repository'ga yuklang, `Settings → Pages`
  dan yoqing.
- **Netlify / Vercel**: butun `oyin-portal` papkasini sudrab tashlasangiz bo'ldi.

Domen ulash uchun hosting xizmatining "Custom domain" bo'limidan foydalaning.

## Cheklovlar (bilib qo'yish uchun)
- Real vaqtli **birgalikda** o'ynash (masalan ikki kishi bitta doskada) hozircha yo'q —
  har kim mustaqil o'ynaydi, faqat natijalar/chat umumiy.
- Bepul Firebase rejasi (Spark) kichik/o'rta loyihalar uchun yetarli; foydalanuvchilar
  soni juda ko'payib ketsa, to'lovli "Blaze" rejasiga o'tish kerak bo'lishi mumkin.
