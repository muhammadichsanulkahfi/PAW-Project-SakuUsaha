const express = require("express");
const router = express.Router();
const pageController = require("../controllers/pageController");

router.get("/", pageController.renderHome);
router.post("/transaksi", pageController.createTransaction);
router.get("/transaksi/:id/edit", pageController.showEditForm);
router.post("/transaksi/:id/update", pageController.editTransaction);
router.post("/transaksi/:id/delete", pageController.removeTransaction);

module.exports = router;
