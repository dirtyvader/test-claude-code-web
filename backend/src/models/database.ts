import Database from 'better-sqlite3';
import path from 'path';
import { Watchlist } from '../types';

const dbPath = path.join(__dirname, '../../data/media-discovery.db');
const db = new Database(dbPath);

// Enable WAL mode for better concurrent access
db.pragma('journal_mode = WAL');

// Initialize database schema
export function initializeDatabase() {
  // Watchlist table
  db.exec(`
    CREATE TABLE IF NOT EXISTS watchlist (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      media_type TEXT NOT NULL CHECK(media_type IN ('movie', 'tv')),
      media_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      poster_path TEXT,
      added_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(media_type, media_id)
    )
  `);

  // User preferences table
  db.exec(`
    CREATE TABLE IF NOT EXISTS user_preferences (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      key TEXT NOT NULL UNIQUE,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `);

  // Recommendations cache table
  db.exec(`
    CREATE TABLE IF NOT EXISTS recommendations_cache (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      media_type TEXT NOT NULL CHECK(media_type IN ('movie', 'tv')),
      media_id INTEGER NOT NULL,
      data TEXT NOT NULL,
      cached_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(media_type, media_id)
    )
  `);

  // Create indexes
  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_watchlist_media
    ON watchlist(media_type, media_id);

    CREATE INDEX IF NOT EXISTS idx_watchlist_added
    ON watchlist(added_at DESC);

    CREATE INDEX IF NOT EXISTS idx_recommendations_cached
    ON recommendations_cache(cached_at);
  `);

  console.log('Database initialized successfully');
}

// Watchlist operations
export const watchlistQueries = {
  getAll: db.prepare<[]>(`
    SELECT * FROM watchlist
    ORDER BY added_at DESC
  `),

  getByType: db.prepare<[string]>(`
    SELECT * FROM watchlist
    WHERE media_type = ?
    ORDER BY added_at DESC
  `),

  getById: db.prepare<[string, number]>(`
    SELECT * FROM watchlist
    WHERE media_type = ? AND media_id = ?
  `),

  add: db.prepare<[string, number, string, string | null]>(`
    INSERT INTO watchlist (media_type, media_id, title, poster_path)
    VALUES (?, ?, ?, ?)
    ON CONFLICT(media_type, media_id) DO NOTHING
  `),

  remove: db.prepare<[string, number]>(`
    DELETE FROM watchlist
    WHERE media_type = ? AND media_id = ?
  `),

  removeById: db.prepare<[number]>(`
    DELETE FROM watchlist
    WHERE id = ?
  `)
};

// User preferences operations
export const preferencesQueries = {
  get: db.prepare<[string]>(`
    SELECT value FROM user_preferences
    WHERE key = ?
  `),

  set: db.prepare<[string, string]>(`
    INSERT INTO user_preferences (key, value)
    VALUES (?, ?)
    ON CONFLICT(key) DO UPDATE SET
      value = excluded.value,
      updated_at = datetime('now')
  `),

  getAll: db.prepare<[]>(`
    SELECT key, value FROM user_preferences
  `)
};

// Recommendations cache operations
export const recommendationsCacheQueries = {
  get: db.prepare<[string, number]>(`
    SELECT data, cached_at FROM recommendations_cache
    WHERE media_type = ? AND media_id = ?
    AND datetime(cached_at) > datetime('now', '-24 hours')
  `),

  set: db.prepare<[string, number, string]>(`
    INSERT INTO recommendations_cache (media_type, media_id, data)
    VALUES (?, ?, ?)
    ON CONFLICT(media_type, media_id) DO UPDATE SET
      data = excluded.data,
      cached_at = datetime('now')
  `),

  clearOld: db.prepare<[]>(`
    DELETE FROM recommendations_cache
    WHERE datetime(cached_at) < datetime('now', '-7 days')
  `)
};

// Cleanup function
export function closeDatabase() {
  db.close();
}

export default db;
