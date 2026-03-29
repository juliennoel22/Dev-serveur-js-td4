import mysql from 'mysql2/promise'
import bluebird from 'bluebird'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const beer_id = body.beer_id

  const connection = await mysql.createConnection({
    host: 'localhost',
    port: 3307,
    user: 'root',
    password: 'root',
    database: 'movies',
    Promise: bluebird,
  })

  await connection.execute(
    'DELETE FROM favorite_beers WHERE beer_id = ?',
    [beer_id]
  )

  await connection.end()

  return {
    success: true
  }
})
