// Dipindahkan dari atribut onsubmit agar tidak diblokir CSP.
document.addEventListener("submit", event => {
  const message = event.target.dataset.confirm;
  if (message && !window.confirm(message)) event.preventDefault();
});
