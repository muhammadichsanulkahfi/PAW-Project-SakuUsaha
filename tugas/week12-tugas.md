# Week 12 — Implementasi dan Pengujian Keamanan Aplikasi

- Nama: _(isi)_
- NIM: _(isi)_
- Kelas: C
- Anggota kelompok: _(isi)_
- Project: SakuUsaha (Express.js, EJS, penyimpanan JSON)

## Kondisi project dan perubahan

Project awal tidak memiliki database SQL, fitur pencarian, atau chat AI. Penyesuaian yang dilakukan:

- Menambahkan pencarian transaksi. Data tetap disimpan di JSON, lalu disalin ke SQLite di memori (`sql.js`) saat pencarian.
- XSS diuji pada field **Kategori** dan **Catatan** karena nilainya ditampilkan kembali.
- Menambahkan halaman `/demo` untuk membandingkan cara aman dan rentan. Halaman ini hanya aktif jika `DEMO_KEAMANAN=1` dan diakses dari localhost.

Cara menjalankan demo:

```bash
npm install
DEMO_KEAMANAN=1 npm run dev                    # Linux/macOS/Git Bash
$env:DEMO_KEAMANAN="1"; npm run dev            # PowerShell
```

Alur data: form → route → controller → validasi dan sanitasi → model → file JSON → EJS (`<%= %>`).

## 1. Validasi Input Server-Side

Validasi frontend dilewati (`noValidate`, tipe input diubah menjadi `text`).

| Input | Sebelum perbaikan | Sesudah perbaikan |
|---|---|---|
| Nominal `1e308` | Tersimpan | Ditolak |
| Nominal `1.5` | Tersimpan | Ditolak |
| Nominal `abc` | Ditolak | Ditolak |
| Satu field kosong / semua kosong | Ditolak | Ditolak |
| Tanggal `abc` | Tersimpan | Ditolak |
| Tanggal `2026-02-31` | Tersimpan | Ditolak |
| Kategori 500 karakter | Tersimpan | Ditolak |
| Catatan 201 karakter | Tersimpan | Ditolak |
| `category[]=x` (array) | Error 500, stack trace tampil | Ditolak |

**Nominal sangat besar**

![input](screenshots/v1-angka-sebelum-input.png)
Sebelum:
![sebelum](screenshots/v1-angka-sebelum-hasil.png)
Sesudah:
![sesudah](screenshots/v1-angka-sesudah-hasil.png)

**Tanggal tidak ada**

![input](screenshots/v2-tanggal-sebelum-input.png)
![sebelum](screenshots/v2-tanggal-sebelum-hasil.png)
![sesudah](screenshots/v2-tanggal-sesudah-hasil.png)

**Tipe data array** (nama field diubah menjadi `category[]`)

![input](screenshots/v3-array-sebelum-input.png)
![sebelum](screenshots/v3-array-sebelum-hasil.png)
![sesudah](screenshots/v3-array-sesudah-hasil.png)

**Satu field kosong**

![input](screenshots/v4-satu-kosong-input.png)
![hasil](screenshots/v4-satu-kosong-hasil.png)

**Tipe data salah**

![input](screenshots/v5-tipe-salah-input.png)
![hasil](screenshots/v5-tipe-salah-hasil.png)

**Semua kosong**

![input](screenshots/v6-semua-kosong-input.png)
![hasil](screenshots/v6-semua-kosong-hasil.png)

**Analisis:** Awalnya masih rentan. Backend hanya memeriksa apakah nominal berupa angka positif dan apakah field terisi. Tipe data, batas atas, format tanggal, dan panjang teks tidak diperiksa. Perbaikannya ada di `utils/validation.js`, dipakai saat tambah dan edit. Error handler di `app.js` juga mencegah stack trace dikirim ke pengguna.

## 2. Sanitasi Input

| Sebelum sanitasi | Sesudah sanitasi |
|---|---|
| `"   Rizki    Ramadan   "` | `"Rizki Ramadan"` |
| `"<b>tes</b>"` | `"<b>tes</b>"` (tampil sebagai teks) |

![input spasi](screenshots/s1-spasi-input.png)
![hasil spasi](screenshots/s1-spasi-hasil.png)
![input html](screenshots/s2-html-input.png)
![hasil html](screenshots/s2-html-hasil.png)

**Analisis:** Aman. Project awal sudah memakai `trim()`. Perbaikan menambahkan perapian spasi ganda dan penghapusan karakter kontrol. Tag HTML sengaja tidak dihapus agar makna input tidak berubah; pengamanannya dilakukan saat output.

## 3. HTML Escaping

**`<b>apa gitu</b>`**: `<%= %>` menampilkan tag sebagai teks, sedangkan `<%- %>` membuat tulisan tebal.

![tag b](screenshots/h1-tag-b.png)

**`<img src=x onerror=alert(1)>`**: pada `<%- %>`, gambar diproses dan `alert(1)` dijalankan.

![alert img](screenshots/h2-img-raw-alert.png)

Dengan CSP aktif (`?csp=1`), elemen gambar tetap dibuat tetapi `onerror` diblokir.

![img dengan csp](screenshots/h3-img-raw-dengan-csp.png)

**Analisis:** `<%= %>` mengubah `<`, `>`, `&`, dan tanda kutip menjadi entitas HTML sehingga browser membacanya sebagai teks. `<%- %>` memasukkan input apa adanya. Karena input pengguna tidak bisa dipercaya, auto-escape harus menjadi default. Halaman utama SakuUsaha hanya memakai `<%= %>`.

## 4. SQL Injection

Payload: `' OR '1'='1`

Pencarian normal:
![normal](screenshots/q1-cari-normal.png)

Payload pada pencarian aplikasi:
![aman](screenshots/q2-sqli-aman.png)

Perbandingan di halaman demo:
![banding](screenshots/q3-sqli-demo-banding.png)

| Cara query | Hasil dari 3 data |
|---|---|
| Prepared statement (`LIKE ?`) | 0 data (aman) |
| Penggabungan string | 3 data (rentan) |

**Analisis:** Pada penggabungan string, tanda kutip di payload menutup string SQL sehingga `OR '1'='1'` menjadi bagian dari perintah. Pada prepared statement, seluruh payload hanya menjadi nilai pencarian. Aplikasi memakai prepared statement (`models/searchModel.js`). Versi rentan hanya ada di halaman demo.

## 5. Cross-Site Scripting (XSS)

Payload: `<script>alert('XSS dari ' + document.cookie)</script>`

Field Kategori dan Catatan di halaman utama:
![input](screenshots/x1-xss-input.png)
![aman](screenshots/x1-xss-aman.png)

Perbandingan raw HTML di halaman demo (cookie palsu `demo=cookie-palsu`):
![alert](screenshots/x2-xss-raw-alert.png)

Raw HTML dengan CSP aktif:
![csp](screenshots/x3-xss-raw-dengan-csp.png)

**Analisis:** Halaman utama aman karena payload ditampilkan sebagai teks dan tidak ada dialog yang muncul. Pada `<%- %>`, script berjalan dan dapat membaca cookie yang tidak berstatus `HttpOnly`. Perlindungan tambahan yang dipasang adalah CSP (`middlewares/security.js`). Konfirmasi hapus dipindahkan ke `public/js/confirm.js` karena CSP memblokir script inline. Project tidak memiliki chat AI.

## Kesimpulan

| Pengujian | Project awal | Sesudah perbaikan |
|---|---|---|
| Validasi server-side | Rentan | Aman untuk skenario yang diuji |
| Sanitasi | Cukup (hanya trim) | Aman |
| HTML escaping | Aman (`<%= %>`) | Aman |
| SQL injection | Tidak ada query SQL | Pencarian baru aman |
| XSS | Aman, tanpa CSP | Aman, dengan CSP |

Yang masih perlu ditambahkan di luar lingkup tugas: login/otorisasi (termasuk untuk `/api/transaksi`) dan perlindungan CSRF.
