// db.js
var path = require('path');
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database(path.join(__dirname, 'db.db')); // DB file on disk (created if not exists)

module.exports = {db}