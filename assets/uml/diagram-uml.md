# Diagram UML — SakuUsaha (Pencatatan Keuangan UMKM)

## B. Behavioral Diagram

### B1. Use Case Diagram

Aktor utama adalah Pemilik Usaha yang mengelola transaksi keuangan. Pengguna API mengakses data melalui endpoint REST.

> Sumber file: [behavior/use-case-diagram.mmd](behavior/use-case-diagram.mmd)

```mermaid
flowchart LR
  PU(["Pemilik Usaha"])
  API(["Pengguna API"])

  subgraph SYS["Sistem SakuUsaha"]
    UC1(["Lihat Ringkasan Keuangan"])
    UC2(["Tambah Pemasukan"])
    UC3(["Tambah Pengeluaran"])
    UC4(["Lihat Riwayat Transaksi"])
    UC5(["Cari Transaksi"])
    UC6(["Edit Transaksi"])
    UC7(["Hapus Transaksi"])
    UC8(["Akses Status, Produk, dan Transaksi via API"])
  end

  PU --> UC1
  PU --> UC2
  PU --> UC3
  PU --> UC4
  PU --> UC5
  PU --> UC6
  PU --> UC7
  API --> UC8
```

### B2. Sequence Diagram — Tambah Transaksi

Alur data dari formulir sampai tersimpan, termasuk validasi dan sanitasi di server.

> Sumber file: [behavior/sequence-tambah-transaksi.mmd](behavior/sequence-tambah-transaksi.mmd)

```mermaid
sequenceDiagram
  actor PU as Pemilik Usaha
  participant V as View (index.ejs)
  participant R as Route
  participant C as pageController
  participant VL as validation.js
  participant M as transactionModel
  participant F as transactions.json

  PU->>V: Isi formulir lalu klik Simpan
  V->>R: POST /transaksi
  R->>C: createTransaction
  C->>VL: validateTransaction(body)
  alt Data tidak valid
    VL-->>C: error
    C-->>V: redirect dengan pesan error
  else Data valid
    VL-->>C: data bersih
    C->>M: addTransaction(data)
    M->>F: simpan
    C-->>V: redirect dengan pesan berhasil
  end
  V-->>PU: Tampilkan ringkasan dan riwayat terbaru
```
