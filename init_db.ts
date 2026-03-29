import mysql from 'mysql2/promise';
import bluebird from 'bluebird';

const setup = async () => {
  const connection = await mysql.createConnection({
    host: 'localhost',
    port: 3307,
    user: 'root',
    password: 'root',
    database: 'movies',
    Promise: bluebird,
  });

  console.log('Building favorite_beers table...');

  await connection.execute(`
    CREATE TABLE IF NOT EXISTS favorite_beers (
      beer_id INT PRIMARY KEY,
      added_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);
  console.log('Database is ready.');

  await connection.end();
};

setup().catch(console.error);
