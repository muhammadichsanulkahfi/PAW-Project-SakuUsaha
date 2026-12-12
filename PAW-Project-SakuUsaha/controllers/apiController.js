const transactionModel = require("../models/transactionModel");
const productModel = require("../models/productModel");

function getStatus(req, res) {
  res.status(200).json({
    success: true,
    application: "SakuUsaha",
    status: "online",
    message: "Server SakuUsaha berjalan dengan baik.",
    timestamp: new Date().toISOString()
  });
}

function getProducts(req, res) {
  const products = productModel.getAllProducts();
  res.status(200).json({
    success: true,
    total: products.length,
    data: products
  });
}

function getTransactions(req, res) {
  const transactions = transactionModel.getAllTransactions();
  res.status(200).json({
    success: true,
    total: transactions.length,
    data: transactions
  });
}

module.exports = { getStatus, getProducts, getTransactions };
