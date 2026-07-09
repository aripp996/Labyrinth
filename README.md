# Project Labyrinth — v2.0

Educational coding game: tulis kode (gaya Python) untuk mengarahkan robot vacuum
mengumpulkan bintang di papan 5x5, hindari dinding dan keluar dari batas papan.

## Apa yang baru di v2.0

- **Refactor modular (ES Modules)** — kode dipecah dari satu file `script.js`
  menjadi modul-modul kecil per tanggung jawab: `auth/`, `game/`, `ui/`,
  `storage/`, `utils/`.
- **Vite** sebagai build tool & dev server.
- **Level dipisahkan dari kode** — setiap level ada di `public/levels/levelN.json`
  dan dimuat lewat `fetch()` saat aplikasi berjalan, bukan hardcoded di JS.
- **Monaco Editor** menggantikan `<textarea>` polos — syntax highlight, nomor
  baris, auto-indent, auto-complete dasar, dan dark theme.

## Struktur Project

```
index.html
package.json
vite.config.js
style.css
public/
    levels/
        level1.json ... level5.json
src/
    auth/
        login.js
        register.js
    game/
        board.js
        movement.js
        robot.js
        collision.js
        level.js
        renderer.js
    ui/
        overlay.js
        console.js
        setting.js
        editor.js       (setup Monaco Editor)
        navigation.js   (perpindahan antar screen / SPA)
    storage/
        storage.js
    utils/
        helper.js
    main.js
```

> Catatan: `ui/editor.js` dan `ui/navigation.js` ditambahkan di luar daftar file
> yang diminta karena setup Monaco Editor dan logika perpindahan screen (SPA)
> butuh tempatnya sendiri agar modul lain tetap fokus pada satu tanggung jawab.

## Cara Menjalankan

```bash
npm install
npm run dev       # jalankan dev server (default: http://localhost:5173)
npm run build     # build untuk produksi ke folder dist/
npm run preview   # preview hasil build
```

## Catatan Implementasi

- Data user (login/register) & progres level masih disimpan di `localStorage`
  lewat `src/storage/storage.js` — sama seperti versi MVP, hanya lebih rapi.
- `game/level.js` mem-fetch semua file `levels/levelN.json` sekali di awal
  (`fetchLevels()`), lalu menyimpannya di memori untuk dipakai modul lain.
- `game/movement.js` adalah "mesin" utama: parsing baris kode dari editor,
  validasi lewat `game/collision.js`, dan menggerakkan robot lewat `game/robot.js`.
- Semua `onclick="..."` inline di HTML pada versi MVP sudah dipindah menjadi
  `addEventListener` di `src/main.js`, sesuai praktik modular ES Modules.
