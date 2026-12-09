EXECREATIONS MOVIE — POSTER V6 (31 poster ditanam langsung + otomatis untuk sisanya)

Yang diperbaiki:
1. 112 film tanpa poster kini dicari otomatis dengan 4 sumber berurutan:
   Wikipedia (tebak judul artikel) -> Wikipedia (pencarian) -> iTunes Movies -> TMDB (opsional, isi TMDB_API_KEY di script.js).
2. Tiap link poster dites dulu (gambar harus benar-benar bisa dimuat) sebelum dipakai.
3. Cache lama yang menyimpan kegagalan dibersihkan otomatis; yang gagal dicoba ulang tiap 10 menit
   (sebelumnya 6 jam) dan otomatis saat internet kembali online.
4. Jika fetch diblokir, pencarian otomatis pindah ke JSONP. Status poster tampil di teks "Poster otomatis: X dari Y film".
5. Poster manual tetap bisa lewat POSTER_SENDIRI di script.js.

Pemasangan: timpa script.js di hosting (index.html, style.css, watch-links.json tidak berubah), lalu Ctrl+F5.

V7: sumber Google ditambahkan (isi GOOGLE_API_KEY dan GOOGLE_CX di script.js, langkah ada di komentar).
ISI_POSTER_MANUAL.txt = daftar film yang belum ada poster; tempel link gambar Google ke POSTER_SENDIRI.

V8: folder api/ (Vercel Serverless Function). Wajib ikut ter-deploy ke Vercel (api/poster.js).
Pencarian poster berjalan di server Vercel, bukan di browser pengunjung.
Opsional: di Vercel > Settings > Environment Variables tambahkan TMDB_API_KEY untuk sumber TMDB.

V9: tampilan mobile dirapikan (header, menu hamburger, hero, kartu film, rel geser, filter, pencarian).

V10: +100 film Indonesia (semua genre) ditambahkan ke katalog. Semuanya punya genre tambahan "Indonesia"
(pilih di filter genre untuk melihat khusus film Indonesia). Poster dicari otomatis (pakai judul Inggris sebagai petunjuk).

V11: filter "Film Indonesia" ditambahkan di bagian Semua Film (dropdown paling kiri: Semua film / Film Indonesia / Film luar negeri).
+200 film Indonesia tahun 2019-2026 (total film Indonesia di katalog: 300).
Catatan: rating belum diisi; sinopsis hanya diisi untuk film yang detailnya sudah dipastikan, sisanya memakai teks standar.

V12: cara paling sederhana untuk poster tanpa API:
- poster-links.json  : daftar 381 film yang belum punya poster, tinggal isi link gambar (format "Judul|Tahun": "https://...").
- isi-poster.html    : halaman bantu. Buka di browser, klik "Cari gambar", salin alamat gambar, tempel, lalu "Unduh poster-links.json".
Link yang kamu isi selalu dipakai lebih dulu daripada pencarian otomatis.


V15 POSTER LINK UPDATE
The poster-links.json file now includes direct poster image URLs for the 12 titles shown in the user screenshot. No API key or API endpoint is used for these entries. External image hosts must remain reachable. The remaining entries in the original 381-title mapping are still blank and need individually verified poster image URLs; this package does not claim to have populated all 381.
