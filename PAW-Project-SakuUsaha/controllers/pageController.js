const transactionModel = require("../models/transactionModel");
const { formatRupiah, formatDate } = require("../utils/format");
const { validateTransaction } = require("../utils/validation");
const { searchTransactions } = require("../models/searchModel");

async function renderHome(req, res, next) {
  try {
    const allTransactions = transactionModel.getAllTransactions();
    // Ringkasan selalu dihitung dari semua data, bukan hasil pencarian.
    const summary = transactionModel.getSummary(allTransactions);
    const q = typeof req.query.q === "string" ? req.query.q.trim().slice(0, 100) : "";
    const transactions = q ? await searchTransactions(allTransactions, q) : allTransactions;

    res.render("index", {
      title: "SakuUsaha",
      transactions,
      summary,
      formatRupiah,
      formatDate,
      q,
      message: req.query.message || "",
      error: req.query.error || "",
      editing: null
    });
  } catch (error) {
    next(error);
  }
}

function createTransaction(req, res) {
  const { data, error } = validateTransaction(req.body);
  if (error) return res.redirect("/?error=" + encodeURIComponent(error));

  transactionModel.addTransaction(data);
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
    q: "",
    message: "",
    error: "",
    editing
  });
}

function editTransaction(req, res) {
  const { data, error } = validateTransaction(req.body);
  if (error) return res.redirect("/?error=" + encodeURIComponent(error));

  const updated = transactionModel.updateTransaction(req.params.id, data);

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
