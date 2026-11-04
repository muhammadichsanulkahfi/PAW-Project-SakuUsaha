const express = require("express");
const path = require("path");
const { PORT } = require("./config/appConfig");
const logger = require("./middlewares/logger");
const pageRoutes = require("./routes/pageRoutes");
const apiRoutes = require("./routes/apiRoutes");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

app.use("/", pageRoutes);
app.use("/api", apiRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint tidak ditemukan."
  });
});

app.listen(PORT, () => {
  console.log(`SakuUsaha berjalan di http://localhost:${PORT}`);
  console.log(`API status: http://localhost:${PORT}/api/status`);
  console.log(`API produk: http://localhost:${PORT}/api/produk`);
});
