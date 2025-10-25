import { SQLiteDatabase } from 'expo-sqlite';

export async function migrateDbIfNeeded(db: SQLiteDatabase) {
  const DATABASE_VERSION = 2;
  const result = await db.getFirstAsync<{ user_version: number }>(
    "PRAGMA user_version"
  );
  let user_version = result ? result.user_version : 0;

  if (user_version === 0) {
    await db.execAsync(`
      PRAGMA journal_mode = 'wal';
      CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL
      );
      INSERT INTO tasks (title) VALUES 
        ('To check email'),
        ('UI task web page'),
        ('Learn javascript basic'),
        ('Learn HTML Advance'),
        ('Medical App UI'),
        ('Learn Java');
    `);

    user_version = 1;
  }

  if (user_version === 1) {
    
    await db.execAsync(`
      ALTER TABLE tasks ADD COLUMN is_done INTEGER DEFAULT 0;
    `);

    
    await db.execAsync(`
      UPDATE tasks SET is_done = 0 WHERE is_done IS NULL;
    `);

    user_version = 2;
  }

  await db.execAsync(`PRAGMA user_version = ${DATABASE_VERSION}`);
}
