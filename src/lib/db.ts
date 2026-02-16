import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const DB_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DB_DIR, 'trends.db');

// Ensure data directory exists
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

// Singleton pattern for database connection
let dbInstance: Database.Database | null = null;

export function getDB(): Database.Database {
  if (!dbInstance) {
    dbInstance = new Database(DB_PATH);

    // Enable WAL mode for better concurrency
    dbInstance.pragma('journal_mode = WAL');

    // Set busy timeout to handle concurrent access
    dbInstance.pragma('busy_timeout = 5000');
  }

  return dbInstance;
}

// Initialize database schema
export function initializeDB() {
  const db = getDB();

  db.exec(`
    CREATE TABLE IF NOT EXISTS trends (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      type TEXT NOT NULL CHECK(type IN ('hashtag', 'audio', 'challenge')),
      growth_rate REAL NOT NULL,
      usage_count INTEGER NOT NULL,
      trending_score REAL NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      description TEXT,
      example_video TEXT,
      top_creators TEXT, -- JSON array
      is_early_warning INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS historical_data (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      trend_id TEXT NOT NULL,
      date TEXT NOT NULL,
      usage_count INTEGER NOT NULL,
      growth_rate REAL NOT NULL,
      FOREIGN KEY (trend_id) REFERENCES trends(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_trends_type ON trends(type);
    CREATE INDEX IF NOT EXISTS idx_trends_growth_rate ON trends(growth_rate DESC);
    CREATE INDEX IF NOT EXISTS idx_trends_trending_score ON trends(trending_score DESC);
    CREATE INDEX IF NOT EXISTS idx_historical_trend_date ON historical_data(trend_id, date);
  `);

  console.log('Database initialized successfully');
}

export function closeDB() {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}

// Export for external access
export default getDB;
