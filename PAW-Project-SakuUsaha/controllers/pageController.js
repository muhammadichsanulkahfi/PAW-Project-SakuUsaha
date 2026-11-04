const transactionModel = require("../models/transactionModel");
const { formatRupiah, formatDate } = require("../utils/format");

function renderHome(req, res) {
  const transactions = transactionModel.getAllTransactions();
  const summary = transactionModel.getSummary(transactions);
  res.render("index", {
    title: "SakuUsaha",
    transactions,
    summary,
    formatRupiah,
    formatDate,
    message: req.query.message || "",
    error: req.query.error || "",
    editing: null
  });
}

function createTransaction(req, res) {
  const { type, amount, date, category, note } = req.body;
  const numericAmount = Number(amount);

  if (!["pemasukan", "pengeluaran"].includes(type) ||
      !Number.isFinite(numericAmount) || numericAmount <= 0 ||
      !date || !category || !category.trim()) {
    return res.redirect("/?error=" + encodeURIComponent("Data belum lengkap atau nominal tidak valid."));
  }

  transactionModel.addTransaction({
    type,
    amount: numericAmount,
    date,
    category: category.trim(),
    note: (note || "").trim()
  });

  res.redirect("/?message=" + encodeURIComponent("Transaksi berhasil disimpan."));
}

function showEditForm(req, res) {
  const editing = transactionModel.getTransactionById(req.params.id);
  if (!editing) return res.redirect("/?error=" + encodeURIComponent("Transaksi tidak ditemukan."));

  const transactions = transactionModel.getAllTransactions();
  const summary = transactionModel.getSummary(transactions);
  res.render("index", {
    title: "SakuUsaha",
    transactions,
    summary,
    formatRupiah,
    formatDate,
    message: "",
    error: "",
    editing
  });
}

function editTransaction(req, res) {
  const { type, amount, date, category, note } = req.body;
  const numericAmount = Number(amount);

  if (!["pemasukan", "pengeluaran"].includes(type) ||
      !Number.isFinite(numericAmount) || numericAmount <= 0 ||
      !date || !category || !category.trim()) {
    return res.redirect("/?error=" + encodeURIComponent("Periksa kembali data transaksi."));
  }

  const updated = transactionModel.updateTransaction(req.params.id, {
    type, amount: numericAmount, date, category: category.trim(), note: (note || "").trim()
  });

  if (!updated) return res.redirect("/?error=" + encodeURIComponent("Transaksi tidak ditemukan."));
  res.redirect("/?message=" + encodeURIComponent("Transaksi berhasil diperbarui."));
}

function removeTransaction(req, res) {
  const deleted = transactionModel.deleteTransaction(req.params.id);
  const message = deleted ? "Transaksi berhasil dihapus." : "Transaksi tidak ditemukan.";
  res.redirect("/?message=" + encodeURIComponent(message));
}

module.exports = {
  renderHome,
  createTransaction,
  showEditForm,
  editTransaction,
  removeTransaction
};
