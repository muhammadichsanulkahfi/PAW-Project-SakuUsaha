const express = require("express");
const path = require("path");
const { PORT } = require("./config/appConfig");
const logger = require("./middlewares/logger");
const securityHeaders = require("./middlewares/security");
const pageRoutes = require("./routes/pageRoutes");
const apiRoutes = require("./routes/apiRoutes");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.disable("x-powered-by");
app.use(securityHeaders);
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

app.use("/", pageRoutes);
app.use("/api", apiRoutes);

if (process.env.DEMO_KEAMANAN === "1") {
  app.use("/demo", require("./routes/demoRoutes"));
}

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint tidak ditemukan."
  });
});

// Error handler: detail error hanya di terminal, tidak dikirim ke pengguna.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    success: false,
    message: "Permintaan tidak dapat diproses."
  });
});

app.listen(PORT, () => {
  console.log(`SakuUsaha berjalan di http://localhost:${PORT}`);
  console.log(`API status: http://localhost:${PORT}/api/status`);
  console.log(`API produk: http://localhost:${PORT}/api/produk`);
});
