// Halaman perbandingan aman vs rentan, KHUSUS praktikum di komputer sendiri.
// Hanya dipasang jika DEMO_KEAMANAN=1 (lihat app.js).
const express = require("express");
const router = express.Router();
const transactionModel = require("../models/transactionModel");
const { searchTransactions, searchUnsafeDemo } = require("../models/searchModel");

router.use((req, res, next) => {
  const local = ["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(req.socket.remoteAddress);
  if (!local) return res.status(403).send("Demo hanya bisa dibuka dari localhost.");
  next();
});

router.get("/", async (req, res, next) => {
  try {
    const input = typeof req.query.input === "string" ? req.query.input : "";
    const mode = req.query.mode === "sql" ? "sql" : "html";
    // CSP dimatikan di demo agar efek raw HTML terlihat, kecuali ?csp=1.
    if (req.query.csp !== "1") res.removeHeader("Content-Security-Policy");
    res.cookie("demo", "cookie-palsu");

    let safe = [];
    let unsafe = null;
    if (mode === "sql" && input) {
      const transactions = transactionModel.getAllTransactions();
      safe = await searchTransactions(transactions, input);
      unsafe = await searchUnsafeDemo(transactions, input);
    }
    res.render("demo", { input, mode, safe, unsafe });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
