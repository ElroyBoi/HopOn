const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', '..', 'hopon.db');
const db = new Database(dbPath);

db.pragma('journal_mode = WAL');

// create watches table if it doesn't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS watches (
    watcher_id TEXT NOT NULL,
    target_id TEXT NOT NULL,
    game_name TEXT NOT NULL,
    PRIMARY KEY (watcher_id, target_id, game_name)
  )
`);

// prepared statements for watch queries
const addWatch = db.prepare(`
  INSERT OR IGNORE INTO watches (watcher_id, target_id, game_name)
  VALUES (?, ?, ?)
`);

const removeWatch = db.prepare(`
  DELETE FROM watches
  WHERE watcher_id = ? AND target_id = ? AND game_name = ?
`);

const getWatchesForUser = db.prepare(`
  SELECT target_id, game_name FROM watches
  WHERE watcher_id = ?
`);

const getWatchers = db.prepare(`
  SELECT watcher_id FROM watches
  WHERE target_id = ? AND (game_name = ? OR game_name = '*')
`);

module.exports = {
  addWatch,
  removeWatch,
  getWatchesForUser,
  getWatchers,
};