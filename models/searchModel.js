const initSqlJs = require("sql.js");

const sqlReady = initSqlJs();

// Data tetap disimpan di JSON. Untuk pencarian, data disalin ke SQLite di memori.
async function createDatabase(transactions) {
  const SQL = await sqlReady;
  const db = new SQL.Database();
  db.run("CREATE TABLE transactions (id TEXT, category TEXT, note TEXT)");
  for (const item of transactions) {
    db.run("INSERT INTO transactions VALUES (?, ?, ?)", [item.id, item.category, item.note]);
  }
  return db;
}

function readIds(statement) {
  const ids = [];
  while (statement.step()) ids.push(statement.get()[0]);
  statement.free();
  return ids;
}

// AMAN: prepared statement, input hanya menjadi nilai parameter.
async function searchTransactions(transactions, keyword) {
  const db = await createDatabase(transactions);
  try {
    // % dan _ di-escape supaya dicari sebagai teks biasa.
    const pattern = "%" + keyword.replace(/[\\%_]/g, "\\$&") + "%";
    const statement = db.prepare(
      "SELECT id FROM transactions WHERE category LIKE ? ESCAPE '\\' OR note LIKE ? ESCAPE '\\'"
    );
    statement.bind([pattern, pattern]);
    const ids = new Set(readIds(statement));
    return transactions.filter(item => ids.has(item.id));
  } finally {
    db.close();
  }
}

// RENTAN: hanya dipakai halaman /demo untuk perbandingan. Jangan ditiru.
async function searchUnsafeDemo(transactions, keyword) {
  const db = await createDatabase(transactions);
  const query = `SELECT id FROM transactions WHERE category LIKE '%${keyword}%'`;
  try {
    const ids = new Set(readIds(db.prepare(query)));
    return { query, rows: transactions.filter(item => ids.has(item.id)) };
  } catch (error) {
    return { query, rows: [], error: error.message };
  } finally {
    db.close();
  }
}

module.exports = { searchTransactions, searchUnsafeDemo };
