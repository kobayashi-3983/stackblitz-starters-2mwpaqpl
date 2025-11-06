// server/dbInit.ts
import dotenv from 'dotenv';
dotenv.config();

const useInMemory = process.env.USE_IN_MEMORY === 'true';

if (!useInMemory) {
  // dynamic import to avoid ts error when pool not exported in in-memory mode
  import('./config/database').then(({ query }) => {
    const init = async () => {
      await query(`
        CREATE TABLE IF NOT EXISTS kanban_cards (
          id SERIAL PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          description TEXT,
          status VARCHAR(50) NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);

      await query(`
        CREATE TABLE IF NOT EXISTS weather_cache (
          id SERIAL PRIMARY KEY,
          city VARCHAR(100) NOT NULL,
          data JSONB NOT NULL,
          cached_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);

      console.log('✅ DB initialized (tables ensured).');
    };

    init().catch((err) => {
      console.error('DB init error:', err);
      process.exit(1);
    });
  });
} else {
  console.log('⚠️ Skipping DB init (in-memory mode).');
}
