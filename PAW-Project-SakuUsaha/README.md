# SakuUsaha — PPAW Week 7

Aplikasi pencatatan keuangan UMKM menggunakan Node.js, Express.js, EJS, Bootstrap CDN, dan pola MVC.

## Fitur
- Ringkasan total pemasukan, pengeluaran, dan saldo.
- Tambah pemasukan dan pengeluaran.
- Riwayat transaksi.
- Edit dan hapus transaksi dengan konfirmasi.
- Validasi data wajib dan nominal.
- Penyimpanan lokal ke `data/transactions.json`.
- Middleware logger: waktu, metode, path, status HTTP, dan durasi.
- API `GET /api/status`, `GET /api/produk`, dan `GET /api/transaksi`.

## Menjalankan project
```bash
npm install
npm run dev
```
Buka `http://localhost:3000`.

## Pengujian API
- `http://localhost:3000/api/status`
- `http://localhost:3000/api/produk`
- `http://localhost:3000/api/transaksi`

## Struktur MVC
- `config/`: konfigurasi aplikasi dan lokasi data.
- `models/`: pengelolaan data transaksi dan produk contoh.
- `middlewares/`: middleware logger.
- `controllers/`: logika halaman dan API.
- `routes/`: routing halaman dan API.
- `views/`: template EJS.
- `utils/`: fungsi format dan waktu.
- `data/`: penyimpanan transaksi JSON lokal.
- `app.js`: entry point Express.

## Catatan
Endpoint `/api/produk` disediakan sebagai endpoint contoh sesuai instruksi Week 7. Fokus produk SakuUsaha tetap pencatatan keuangan UMKM sesuai PRD.

## PPAW Week 7

Project SakuUsaha merupakan aplikasi pencatatan keuangan UMKM.

Fitur:
- Dashboard keuangan
- Pencatatan pemasukan
- Pencatatan pengeluaran
- Riwayat transaksi
- REST API Status
- REST API Produk
- Middleware Logger

Teknologi:
- Node.js
- Express.js
- EJS
- Bootstrap