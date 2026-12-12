const { formatTime } = require("../utils/time");

function logger(req, res, next) {
  const started = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - started;
    console.log(
      `[${formatTime()}] ${req.method} ${req.originalUrl} - ${res.statusCode} - ${duration}ms`
    );
  });
  next();
}

module.exports = logger;
