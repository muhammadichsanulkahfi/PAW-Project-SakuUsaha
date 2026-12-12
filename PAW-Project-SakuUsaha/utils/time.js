function formatTime() {
  return new Date().toLocaleTimeString("id-ID", {
    hour12: false,
    timeZone: "Asia/Jakarta"
  });
}

module.exports = { formatTime };
