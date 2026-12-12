const fs = require("fs");
const { DATA_FILE } = require("../config/appConfig");

function readTransactions() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      fs.mkdirSync(require("path").dirname(DATA_FILE), { recursive: true });
      fs.writeFileSync(DATA_FILE, "[]", "utf8");
    }
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  } catch (error) {
    console.error("Gagal membaca data transaksi:", error.message);
    return [];
  }
}

function saveTransactions(transactions) {
  fs.mkdirSync(require("path").dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(transactions, null, 2), "utf8");
}

function getAllTransactions() {
  return readTransactions().sort((a, b) => new Date(b.date) - new Date(a.date));
}

function addTransaction(data) {
  const transactions = readTransactions();
  const transaction = {
    id: Date.now().toString(),
    type: data.type,
    amount: Number(data.amount),
    date: data.date,
    category: data.category,
    note: data.note || ""
  };
  transactions.push(transaction);
  saveTransactions(transactions);
  return transaction;
}

function getTransactionById(id) {
  return readTransactions().find(item => item.id === id);
}

function updateTransaction(id, data) {
  const transactions = readTransactions();
  const index = transactions.findIndex(item => item.id === id);
  if (index === -1) return null;
  transactions[index] = {
    ...transactions[index],
    type: data.type,
    amount: Number(data.amount),
    date: data.date,
    category: data.category,
    note: data.note || ""
  };
  saveTransactions(transactions);
  return transactions[index];
}

function deleteTransaction(id) {
  const transactions = readTransactions();
  const filtered = transactions.filter(item => item.id !== id);
  if (filtered.length === transactions.length) return false;
  saveTransactions(filtered);
  return true;
}

function getSummary(transactions = getAllTransactions()) {
  const income = transactions
    .filter(item => item.type === "pemasukan")
    .reduce((total, item) => total + Number(item.amount), 0);
  const expense = transactions
    .filter(item => item.type === "pengeluaran")
    .reduce((total, item) => total + Number(item.amount), 0);

  return { income, expense, balance: income - expense, total: transactions.length };
}

module.exports = {
  getAllTransactions,
  addTransaction,
  getTransactionById,
  updateTransaction,
  deleteTransaction,
  getSummary
};
