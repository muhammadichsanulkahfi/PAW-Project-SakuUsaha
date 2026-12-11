const MAX_AMOUNT = 1_000_000_000_000; // Rp1 triliun
const MAX_CATEGORY = 60;
const MAX_NOTE = 200;

// Sanitasi: buang karakter kontrol, rapikan spasi berlebih, lalu trim.
// Simbol HTML TIDAK dihapus; pengamanannya dilakukan saat output (<%= %>).
function sanitizeText(value) {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[ \t]+/g, " ")
    .trim();
}

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  // Tanggal seperti 2026-02-31 akan bergeser, sehingga tidak sama lagi.
  return !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value &&
    value >= "2000-01-01" && value <= "2100-12-31";
}

function validateTransaction(body = {}) {
  const { type, date, category, note = "" } = body;
  const amount = typeof body.amount === "number" ? String(body.amount) : body.amount;

  // Cek tipe lebih dulu: input seperti category[]=x berbentuk array.
  if ([type, amount, date, category, note].some(value => typeof value !== "string")) {
    return { error: "Data belum lengkap atau tipe data tidak sesuai." };
  }
  if (!["pemasukan", "pengeluaran"].includes(type)) {
    return { error: "Jenis transaksi tidak valid." };
  }
  if (!/^\d+$/.test(amount) || Number(amount) < 1 || Number(amount) > MAX_AMOUNT) {
    return { error: "Nominal harus bilangan bulat 1 sampai 1.000.000.000.000." };
  }
  if (!isValidDate(date)) {
    return { error: "Tanggal tidak valid." };
  }

  const cleanCategory = sanitizeText(category);
  const cleanNote = sanitizeText(note.replace(/\r\n/g, "\n"));

  if (!cleanCategory || cleanCategory.length > MAX_CATEGORY) {
    return { error: `Kategori wajib diisi, maksimal ${MAX_CATEGORY} karakter.` };
  }
  if (cleanNote.length > MAX_NOTE) {
    return { error: `Catatan maksimal ${MAX_NOTE} karakter.` };
  }

  return {
    data: { type, amount: Number(amount), date, category: cleanCategory, note: cleanNote }
  };
}

module.exports = { validateTransaction, sanitizeText, MAX_AMOUNT, MAX_CATEGORY, MAX_NOTE };
