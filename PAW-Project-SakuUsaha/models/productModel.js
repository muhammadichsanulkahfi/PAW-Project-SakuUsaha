// Data contoh untuk memenuhi endpoint GET /api/produk pada tugas Week 7.
// Data ini hanya contoh API, bukan fitur inventaris SakuUsaha.
const products = [
  { id: 1, name: "Buku Catatan", category: "Perlengkapan", price: 12000 },
  { id: 2, name: "Pulpen", category: "Perlengkapan", price: 5000 },
  { id: 3, name: "Kalkulator", category: "Perlengkapan", price: 45000 }
];

function getAllProducts() {
  return products;
}

module.exports = { getAllProducts };
