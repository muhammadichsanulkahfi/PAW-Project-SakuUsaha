const express = require("express");
const router = express.Router();
const apiController = require("../controllers/apiController");

router.get("/status", apiController.getStatus);
router.get("/produk", apiController.getProducts);
router.get("/transaksi", apiController.getTransactions);

module.exports = router;
