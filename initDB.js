// initDB.js

const {db} = require('./db');

async function initDb() {
  await db.exec(`DROP TABLE IF EXISTS files;`);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS files (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      filename TEXT,
      url TEXT,
      source TEXT,
      hash TEXT UNIQUE,
      ocr_text TEXT,
      ocr_text_word_count INTEGER,
      processed_text_one TEXT,
      processed_text_one_word_count INTEGER,
      processed_text_two TEXT,
      processed_text_two_word_count INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  await db.close();
  console.log("DB initialized");
}

initDb().catch(console.error);
