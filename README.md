# ders-bahcem

İki kişilik çalışma uygulaması: pomodoro yaptıkça ortak bahçede çiçek açar.

- `index.html`, `app.js`, `zar.js`: ekranlar ve piksel çizimler
- `arac/veri.mjs`: veri katmanı (Firebase Realtime Database). Değişince `npm install && npm run kur` ile `veri.js` üretilir.
- `ayar.js`: Firebase web ayarı. Gizli değildir; erişimi `kurallar.json` korur.
- `kurallar.json`: Firebase konsolundaki Realtime Database kurallarına yapıştırılır.

Kişisel veriler bu depoda tutulmaz.
